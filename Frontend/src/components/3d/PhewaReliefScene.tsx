'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const WATER_HEX = '#0E2A2F';
const STONE_HEX = '#7C918F';
const MIST_HEX = '#E9EEEC';
const MARIGOLD_HEX = '#F2A900';

/**
 * Deterministic elevation field sculpted to resemble Machhapuchhre's
 * twin-peaked fishtail summit rising above Phewa Lake.
 */
function sampleElevation(x: number, z: number): number {
  // Mountain sits in z in [-9.5, 0.2], tapering to 0 at shoreline z >= 0.2
  const shoreMask = THREE.MathUtils.smoothstep(-z, -0.2, 2.2);
  if (shoreMask <= 0.0001) return 0;

  // Back fade so the massif tapers cleanly into the distant fog
  const backMask = THREE.MathUtils.smoothstep(z, -10.5, -5.5);

  // Eastern main fishtail spire (slightly taller, sharper)
  const dxE = (x - 0.85) / 1.35;
  const dzE = (z + 4.1) / 1.45;
  const eastPeak = 4.65 * Math.exp(-(dxE * dxE + dzE * dzE));

  // Western twin fishtail spire
  const dxW = (x + 0.78) / 1.25;
  const dzW = (z + 3.85) / 1.4;
  const westPeak = 4.15 * Math.exp(-(dxW * dxW + dzW * dzW));

  // Carve the characteristic fishtail notch between the twin spires
  const dxNotch = (x - 0.04) / 0.58;
  const dzNotch = (z + 3.95) / 1.15;
  const notch = 1.65 * Math.exp(-(dxNotch * dxNotch + dzNotch * dzNotch));

  // Sweeping left and right Himalayan flanking ridges
  const dxLeft = (x + 3.8) / 3.1;
  const dzLeft = (z + 4.6) / 2.2;
  const leftRidge = 2.15 * Math.exp(-(dxLeft * dxLeft + dzLeft * dzLeft));

  const dxRight = (x - 4.1) / 3.2;
  const dzRight = (z + 4.9) / 2.4;
  const rightRidge = 2.05 * Math.exp(-(dxRight * dxRight + dzRight * dzRight));

  // Broad lower massif apron descending toward Phewa Lake
  const dxBase = x / 6.8;
  const dzBase = (z + 3.5) / 3.2;
  const apron = 1.15 * Math.exp(-(dxBase * dxBase + dzBase * dzBase));

  // Deterministic alpine ridge faceting (no random jitter)
  const ridgeNoise =
    (Math.sin(x * 1.45 + z * 0.9) * 0.18 +
      Math.cos(x * 2.7 - z * 2.1) * 0.1 +
      Math.sin(x * 4.9 + z * 3.8) * 0.045) *
    THREE.MathUtils.smoothstep(eastPeak + westPeak + leftRidge + rightRidge, 0.3, 2.2);

  const rawHeight = Math.max(
    0,
    eastPeak + westPeak - notch + leftRidge + rightRidge + apron + ridgeNoise
  );

  return rawHeight * shoreMask * backMask;
}

interface ContourTier {
  positions: Float32Array;
  color: string;
  opacity: number;
}

/**
 * Generates marching-squares iso-elevation contour segments across the heightfield
 * so lines trace Machhapuchhre's twin peaks cleanly without noisy triangle diagonals.
 */
function buildContourGeometry(
  gridX: number,
  gridZ: number,
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number
): {
  surfaceGeo: THREE.BufferGeometry;
  tiers: ContourTier[];
} {
  const cols = gridX + 1;
  const rows = gridZ + 1;
  const heights = new Float32Array(cols * rows);
  const xs = new Float32Array(cols);
  const zs = new Float32Array(rows);

  for (let i = 0; i < cols; i++) {
    xs[i] = minX + (i / gridX) * (maxX - minX);
  }
  for (let j = 0; j < rows; j++) {
    zs[j] = minZ + (j / gridZ) * (maxZ - minZ);
  }

  let maxH = 0;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const h = sampleElevation(xs[i], zs[j]);
      heights[j * cols + i] = h;
      if (h > maxH) maxH = h;
    }
  }

  // Build shaded relief mesh
  const positions = new Float32Array(cols * rows * 3);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const idx = j * cols + i;
      positions[idx * 3] = xs[i];
      positions[idx * 3 + 1] = heights[idx];
      positions[idx * 3 + 2] = zs[j];
    }
  }

  const indices: number[] = [];
  for (let j = 0; j < gridZ; j++) {
    for (let i = 0; i < gridX; i++) {
      const a = j * cols + i;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const surfaceGeo = new THREE.BufferGeometry();
  surfaceGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  surfaceGeo.setIndex(indices);
  surfaceGeo.computeVertexNormals();

  // Extract iso-elevation contour lines grouped into three colour bands
  const lowerSegs: number[] = [];
  const midSegs: number[] = [];
  const summitSegs: number[] = [];

  const levelCount = 28;
  const minLevel = 0.14;
  const maxLevel = maxH * 0.96;

  for (let l = 0; l < levelCount; l++) {
    const t = l / (levelCount - 1);
    const level = minLevel + t * (maxLevel - minLevel);
    const target =
      t >= 0.74 ? summitSegs : t >= 0.42 ? midSegs : lowerSegs;
    const yLift = level + 0.018;

    for (let j = 0; j < gridZ; j++) {
      const z0 = zs[j];
      const z1 = zs[j + 1];
      for (let i = 0; i < gridX; i++) {
        const x0 = xs[i];
        const x1 = xs[i + 1];

        const h00 = heights[j * cols + i];
        const h10 = heights[j * cols + i + 1];
        const h11 = heights[(j + 1) * cols + i + 1];
        const h01 = heights[(j + 1) * cols + i];

        const crossings: Array<[number, number]> = [];

        // Top edge (00 -> 10)
        if ((h00 < level) !== (h10 < level)) {
          const f = (level - h00) / (h10 - h00);
          crossings.push([x0 + f * (x1 - x0), z0]);
        }
        // Right edge (10 -> 11)
        if ((h10 < level) !== (h11 < level)) {
          const f = (level - h10) / (h11 - h10);
          crossings.push([x1, z0 + f * (z1 - z0)]);
        }
        // Bottom edge (11 -> 01)
        if ((h11 < level) !== (h01 < level)) {
          const f = (level - h11) / (h01 - h11);
          crossings.push([x1 + f * (x0 - x1), z1]);
        }
        // Left edge (01 -> 00)
        if ((h01 < level) !== (h00 < level)) {
          const f = (level - h01) / (h00 - h01);
          crossings.push([x0, z1 + f * (z0 - z1)]);
        }

        if (crossings.length === 2) {
          target.push(
            crossings[0][0],
            yLift,
            crossings[0][1],
            crossings[1][0],
            yLift,
            crossings[1][1]
          );
        } else if (crossings.length === 4) {
          target.push(
            crossings[0][0],
            yLift,
            crossings[0][1],
            crossings[1][0],
            yLift,
            crossings[1][1],
            crossings[2][0],
            yLift,
            crossings[2][1],
            crossings[3][0],
            yLift,
            crossings[3][1]
          );
        }
      }
    }
  }

  return {
    surfaceGeo,
    tiers: [
      { positions: new Float32Array(lowerSegs), color: STONE_HEX, opacity: 0.42 },
      { positions: new Float32Array(midSegs), color: MIST_HEX, opacity: 0.56 },
      { positions: new Float32Array(summitSegs), color: MARIGOLD_HEX, opacity: 0.92 },
    ],
  };
}

const WATER_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float w1 = sin(pos.x * 0.95 + uTime * 0.65) * cos(pos.y * 1.85 - uTime * 0.45);
    float w2 = sin(pos.x * 2.1 - pos.y * 3.4 + uTime * 0.9) * 0.45;
    float w3 = cos(pos.y * 5.2 + uTime * 1.15) * 0.25;
    float wave = (w1 + w2 + w3) * 0.045;

    // Calm water near the shoreline, gentle ripples in the lake basin
    float shoreDamp = smoothstep(0.0, 0.22, uv.y);
    pos.z += wave * shoreDamp;
    vWave = wave * shoreDamp;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const WATER_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uDeepWater;
  uniform vec3 uStone;
  uniform vec3 uMist;
  uniform vec3 uMarigold;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vWave;

  void main() {
    // Horizontal lake ripple bands
    float rippleA = sin(vWorldPos.z * 7.5 - uTime * 1.15 + sin(vWorldPos.x * 1.4) * 1.6);
    float rippleB = cos(vWorldPos.z * 13.0 + uTime * 0.8 + vWorldPos.x * 0.85);
    float crest = smoothstep(0.55, 0.98, rippleA * 0.6 + rippleB * 0.4);

    // Inverted reflection shimmer of Machhapuchhre's twin peaks in Phewa Lake
    float peakReflectEast = exp(-pow((vWorldPos.x - 0.85) * 0.72, 2.0));
    float peakReflectWest = exp(-pow((vWorldPos.x + 0.78) * 0.78, 2.0));
    float peakMask = clamp(peakReflectEast + peakReflectWest * 0.9, 0.0, 1.0);

    // Distance fade along the lake from shoreline outward
    float distFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.52, 0.96, vUv.y));
    float edgeFade = 1.0 - smoothstep(0.28, 0.5, abs(vUv.x - 0.5));

    vec3 col = uDeepWater;
    col = mix(col, uStone, crest * 0.22 * distFade * edgeFade);
    col = mix(col, uMist, crest * peakMask * 0.28 * distFade);
    col = mix(col, uMarigold, smoothstep(0.72, 1.0, crest) * peakMask * 0.34 * distFade);

    // Soft shoreline mist line where mountain meets Phewa Lake
    float shoreline = exp(-pow((vUv.y - 0.05) * 28.0, 2.0)) * edgeFade;
    col = mix(col, uStone, shoreline * 0.35);

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface ReliefGroupProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const ReliefGroup: React.FC<ReliefGroupProps> = ({ pointerRef }) => {
  const groupRef = useRef<THREE.Group>(null);

  const { surfaceGeo, tiers } = useMemo(
    () => buildContourGeometry(110, 72, -11.5, 11.5, -10.5, 0.4),
    []
  );

  const tierGeometries = useMemo(() => {
    return tiers.map((tier) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(tier.positions, 3));
      return { geo, color: tier.color, opacity: tier.opacity };
    });
  }, [tiers]);

  const waterUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeepWater: { value: new THREE.Color(WATER_HEX) },
      uStone: { value: new THREE.Color(STONE_HEX) },
      uMist: { value: new THREE.Color(MIST_HEX) },
      uMarigold: { value: new THREE.Color(MARIGOLD_HEX) },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    waterUniforms.uTime.value += dt;

    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      const targetRotY = pointerRef.current.x * 0.11 + Math.sin(t * 0.16) * 0.025;
      const targetRotX = pointerRef.current.y * 0.045;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 2.6
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 2.6
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.15, 0]}>
      {/* Sculpted Machhapuchhre massif base */}
      <mesh geometry={surfaceGeo}>
        <meshStandardMaterial
          color="#0A2025"
          roughness={0.94}
          metalness={0.05}
          flatShading
        />
      </mesh>

      {/* Topographic contour lines: stone base, mist mid-ridge, marigold twin summit */}
      {tierGeometries.map((tier, idx) => (
        <lineSegments key={idx} geometry={tier.geo}>
          <lineBasicMaterial
            color={tier.color}
            transparent
            opacity={tier.opacity}
          />
        </lineSegments>
      ))}

      {/* Rippling Phewa Lake surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 5.2]}>
        <planeGeometry args={[28, 11.2, 96, 64]} />
        <shaderMaterial
          vertexShader={WATER_VERTEX_SHADER}
          fragmentShader={WATER_FRAGMENT_SHADER}
          uniforms={waterUniforms}
        />
      </mesh>
    </group>
  );
};

export interface PhewaReliefSceneProps {
  isVisible: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const PhewaReliefScene: React.FC<PhewaReliefSceneProps> = ({
  isVisible,
  pointerRef,
}) => {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isVisible ? 'always' : 'demand'}
      camera={{ position: [0, 2.35, 7.6], fov: 40, near: 0.1, far: 45 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      className="h-full w-full"
    >
      <color attach="background" args={[WATER_HEX]} />
      <fog attach="fog" args={[WATER_HEX, 10.5, 24]} />

      <ambientLight intensity={0.45} color={MIST_HEX} />
      <directionalLight position={[6, 9, 4]} intensity={1.15} color={MARIGOLD_HEX} />
      <directionalLight position={[-7, 5, 2]} intensity={0.55} color={STONE_HEX} />

      <ReliefGroup pointerRef={pointerRef} />
    </Canvas>
  );
};

export default PhewaReliefScene;
