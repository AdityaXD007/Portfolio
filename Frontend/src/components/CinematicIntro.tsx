'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Anton } from 'next/font/google';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { scrollToTarget } from '@/components/SmoothScroll';

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface IntroClip {
  id: string;
  src: string;
  /** Fixed duration in seconds for stable pinned scroll height */
  duration: number;
  label: string;
}

/**
 * Full journey sequence durations (seconds): 8, 8, 8.
 */
const IDLE_CLIP_SRC = '/videos/web/clip00.mp4';
const FISHTAIL_CUTOUT_SRC = '/images/fishtail-cutout.png';
const IDLE_MEDIA_ASPECT = 1280 / 720;
const SUMMIT_Y_RATIO = 0.4;
const SUMMIT_OVERLAP_RATIO = 0.45;
const SUMMIT_TOP_CSS = 'calc(50% - 0.1 * max(100%, 56.25vw) + 7.1vw)';
const IDLE_TITLE_TEXT = 'ADITYA KARKI';
const IDLE_SUBTITLE_TEXT = 'FULL-STACK DEVELOPER';
const IDLE_TITLE_LEFT = Array.from('ADITYA');
const IDLE_TITLE_RIGHT = Array.from('KARKI');
const IDLE_TITLE_EXIT_MAX_PX = 360;
const IDLE_TITLE_SINK_PX = 140;
const IDLE_TITLE_DROP_SHADOW = 'drop-shadow(0 14px 36px rgba(10, 20, 45, 0.26))';
const IDLE_SUBTITLE_TEXT_SHADOW = '0 2px 12px rgba(8, 18, 42, 0.35)';

const INTRO_CLIPS: readonly IntroClip[] = [
  { id: 'clip1', src: '/videos/web/clip1.mp4', duration: 8, label: 'Machhapuchhre' },
  { id: 'clip2', src: '/videos/web/clip2.mp4', duration: 8, label: 'Down through clouds' },
  { id: 'clip3', src: '/videos/web/clip3.mp4', duration: 8, label: 'Phewa Lake' },
];

const PX_PER_SECOND = 280;
const TOTAL_CONFIG_DURATION = INTRO_CLIPS.reduce((sum, clip) => sum + clip.duration, 0);
export const INTRO_SCROLL_DISTANCE = Math.round(TOTAL_CONFIG_DURATION * PX_PER_SECOND);
const LAST_CLIP_INDEX = INTRO_CLIPS.length - 1;
const RIPPLE_START_LOCAL_PROGRESS = 0.8;
const RIPPLE_TO_SOLID_END = 0.6;
const RIPPLE_FILTER_ID = 'cinematic-lake-ripple';

interface ClipSegment extends IntroClip {
  index: number;
  start: number;
  end: number;
}

const CLIP_SEGMENTS: readonly ClipSegment[] = (() => {
  let cursor = 0;
  return INTRO_CLIPS.map((clip, index) => {
    const start = cursor / TOTAL_CONFIG_DURATION;
    cursor += clip.duration;
    const end = cursor / TOTAL_CONFIG_DURATION;
    return { ...clip, index, start, end };
  });
})();

interface SceneOverlay {
  id: string;
  primary: string;
  secondary?: string;
  clipIndex: number;
  startsVisible?: boolean;
  fadeInStart: number;
  fadeInEnd: number;
  fadeOutStart: number;
  fadeOutEnd: number;
}

const SCENE_OVERLAYS: readonly SceneOverlay[] = [
  {
    id: 'overlay-clip2',
    primary: 'Above the clouds',
    clipIndex: 1,
    fadeInStart: 0.12,
    fadeInEnd: 0.3,
    fadeOutStart: 0.7,
    fadeOutEnd: 0.88,
  },
  {
    id: 'overlay-clip3',
    primary: 'Pokhara, Nepal',
    clipIndex: 2,
    fadeInStart: 0.1,
    fadeInEnd: 0.28,
    fadeOutStart: 0.58,
    fadeOutEnd: 0.76,
  },
];

const OVERLAY_TEXT_SHADOW =
  '0 2px 12px rgba(0, 0, 0, 0.75), 0 4px 28px rgba(0, 0, 0, 0.55), 0 1px 3px rgba(0, 0, 0, 0.85)';

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function computeOverlayState(
  overlay: SceneOverlay,
  scrollPx: number
): { opacity: number; translateY: number } {
  const seg = CLIP_SEGMENTS[overlay.clipIndex];
  const segStartPx = seg.start * INTRO_SCROLL_DISTANCE;
  const segEndPx = seg.end * INTRO_SCROLL_DISTANCE;
  const spanPx = segEndPx - segStartPx;

  if (spanPx <= 1) {
    return { opacity: 0, translateY: 0 };
  }

  const t = (scrollPx - segStartPx) / spanPx;

  if (overlay.startsVisible) {
    if (t <= overlay.fadeOutStart) {
      return { opacity: 1, translateY: 0 };
    }
    if (t >= overlay.fadeOutEnd) {
      return { opacity: 0, translateY: -10 };
    }
    const outProgress = smoothstep(
      (t - overlay.fadeOutStart) / Math.max(1e-4, overlay.fadeOutEnd - overlay.fadeOutStart)
    );
    return { opacity: 1 - outProgress, translateY: -10 * outProgress };
  }

  if (t <= overlay.fadeInStart || t >= overlay.fadeOutEnd) {
    return { opacity: 0, translateY: t <= overlay.fadeInStart ? 12 : -8 };
  }
  if (t < overlay.fadeInEnd) {
    const inProgress = smoothstep(
      (t - overlay.fadeInStart) / Math.max(1e-4, overlay.fadeInEnd - overlay.fadeInStart)
    );
    return { opacity: inProgress, translateY: 12 * (1 - inProgress) };
  }
  if (t <= overlay.fadeOutStart) {
    return { opacity: 1, translateY: 0 };
  }
  const outProgress = smoothstep(
    (t - overlay.fadeOutStart) / Math.max(1e-4, overlay.fadeOutEnd - overlay.fadeOutStart)
  );
  return { opacity: 1 - outProgress, translateY: -8 * outProgress };
}

const SEEK_EPSILON = 1 / 60; // ~16ms frame tolerance

function safeSeek(video: HTMLVideoElement, targetTime: number, epsilon: number): void {
  if (video.seeking || video.readyState < 1) return;
  if (Math.abs(video.currentTime - targetTime) > epsilon) {
    video.currentTime = targetTime;
  }
}

function getSegmentAtProgress(progress: number): { index: number; localProgress: number } {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < CLIP_SEGMENTS.length; i++) {
    const seg = CLIP_SEGMENTS[i];
    const isLast = i === CLIP_SEGMENTS.length - 1;
    if (clamped < seg.end || isLast) {
      const span = seg.end - seg.start;
      const localProgress = span > 0 ? Math.max(0, Math.min(1, (clamped - seg.start) / span)) : 0;
      return { index: i, localProgress };
    }
  }
  return { index: 0, localProgress: 0 };
}

export interface CinematicIntroProps {
  /** Element ID to scroll to when "Skip intro" is clicked */
  skipTargetId?: string;
  /** Called once when the user finishes or skips the intro */
  onComplete?: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  skipTargetId = 'intro-end',
  onComplete,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const skipAnchorRef = useRef<HTMLDivElement | null>(null);
  const videoStageRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<HTMLDivElement | null>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement | null>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement | null>(null);
  const idleVideoRef = useRef<HTMLVideoElement | null>(null);
  const idleTitlePosRef = useRef<HTMLDivElement | null>(null);
  const idleTitleWrapRef = useRef<HTMLDivElement | null>(null);
  const idleSubtitleRef = useRef<HTMLParagraphElement | null>(null);
  const lowerLineRef = useRef<HTMLSpanElement | null>(null);
  const titleLetterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cutoutRef = useRef<HTMLImageElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const realDurationsRef = useRef<number[]>(INTRO_CLIPS.map((c) => c.duration));
  const hasPlayedTitleIntroRef = useRef<boolean>(false);
  const hasCompletedRef = useRef<boolean>(false);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  const activeIndexRef = useRef<number>(0);
  const visibleIndexRef = useRef<number>(0);
  const desiredProgressRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const iosUnlockedRef = useRef<boolean>(false);
  const idleModeRef = useRef<'entering' | 'playing' | 'exiting' | 'hidden' | 'blocked'>('hidden');

  // Detect prefers-reduced-motion (SSR-safe + live change listener)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => {
      query.removeEventListener('change', update);
    };
  }, []);

  // Keep the idle title anchored so the 1280x720 summit (50% x, 40% y) covers 45%
  // of the lower line height under object-cover cropping (single line on wide, lower line on narrow)
  useEffect(() => {
    const section = sectionRef.current;
    const posEl = idleTitlePosRef.current;
    if (!section || !posEl) return;

    const updateSummitPosition = () => {
      const width = section.clientWidth;
      const height = section.clientHeight;
      if (width <= 0 || height <= 0) return;
      const renderedHeight = Math.max(height, width / IDLE_MEDIA_ASPECT);
      const summitY = height / 2 + (SUMMIT_Y_RATIO - 0.5) * renderedHeight;
      const lowerLineHeight = lowerLineRef.current?.offsetHeight ?? 0;
      const bottomY = summitY + lowerLineHeight * SUMMIT_OVERLAP_RATIO;
      posEl.style.top = `${bottomY.toFixed(2)}px`;
    };

    updateSummitPosition();

    const observer = new ResizeObserver(updateSummitPosition);
    observer.observe(section);
    if (lowerLineRef.current) {
      observer.observe(lowerLineRef.current);
    }
    window.addEventListener('resize', updateSummitPosition);
    document.fonts?.ready.then(updateSummitPosition).catch(() => {});

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSummitPosition);
    };
  }, [prefersReducedMotion]);

  const completeExitIdle = useCallback(() => {
    idleModeRef.current = 'hidden';
    const idleVideo = idleVideoRef.current;
    if (idleVideo) {
      idleVideo.style.opacity = '0';
      idleVideo.pause();
    }
  }, []);

  // Apply layer z-index & opacity directly to DOM to avoid flashes or React re-render lag
  const syncLayerVisibility = useCallback(
    (targetIndex: number, frameReady = false) => {
      const targetVideo = videoRefs.current[targetIndex];
      const canShowTarget = Boolean(targetVideo && targetVideo.readyState >= 2);
      const nextVisible = canShowTarget ? targetIndex : visibleIndexRef.current;

      if (canShowTarget) {
        visibleIndexRef.current = targetIndex;
      }

      videoRefs.current.forEach((video, idx) => {
        if (!video) return;
        if (idx === nextVisible) {
          video.style.opacity = '1';
          video.style.zIndex = '2';
        } else if (idx === targetIndex) {
          // Incoming clip still decoding: keep underneath until readyState >= 2
          video.style.opacity = '0';
          video.style.zIndex = '1';
        } else {
          video.style.opacity = '0';
          video.style.zIndex = '0';
        }
      });

      if (
        idleModeRef.current === 'exiting' &&
        canShowTarget &&
        targetVideo &&
        (frameReady || !targetVideo.seeking)
      ) {
        completeExitIdle();
      }
    },
    [completeExitIdle]
  );

  // Seek active video to the exact target frame for current scrubbed progress,
  // and scrub the water-ripple dissolve over the last 20% of clip3
  const applyProgressToVideos = useCallback(
    (progress: number) => {
      const vh = typeof window !== 'undefined' && window.innerHeight > 0 ? window.innerHeight : 900;
      const clampedProgress = Math.max(0, Math.min(1, progress));
      const scrollPx = clampedProgress * INTRO_SCROLL_DISTANCE;
      const { index, localProgress } = getSegmentAtProgress(clampedProgress);

      if (index !== activeIndexRef.current) {
        activeIndexRef.current = index;
        setActiveIndex(index);
      }

      const video = videoRefs.current[index];
      if (video && video.readyState >= 1) {
        const realDuration =
          Number.isFinite(video.duration) && video.duration > 0
            ? video.duration
            : realDurationsRef.current[index];

        // Keep slightly before the absolute end so the last frame never blanks out
        const maxTime = Math.max(0, realDuration - 0.02);
        const targetTime = Math.max(0, Math.min(maxTime, localProgress * realDuration));

        safeSeek(video, targetTime, SEEK_EPSILON);
      }

      // Sink the idle title behind the mountain and fade it out together with the cutout
      // on the first scroll, before clip1's camera moves noticeably (reverses on scroll-up)
      const idleExitDistance = Math.max(120, Math.min(IDLE_TITLE_EXIT_MAX_PX, Math.round(vh * 0.4)));
      const idleExitProgress = smoothstep(scrollPx / idleExitDistance);
      const idleExitOpacity = 1 - idleExitProgress;
      const idleExitVisibility = idleExitOpacity <= 0.001 ? 'hidden' : 'visible';
      const sinkY = idleExitProgress * IDLE_TITLE_SINK_PX;
      const idleTitleWrap = idleTitleWrapRef.current;
      if (idleTitleWrap) {
        idleTitleWrap.style.opacity = String(idleExitOpacity);
        idleTitleWrap.style.visibility = idleExitVisibility;
        idleTitleWrap.style.transform = `translate3d(0, ${sinkY.toFixed(2)}px, 0)`;
      }
      const cutout = cutoutRef.current;
      if (cutout) {
        cutout.style.opacity = String(idleExitOpacity);
        cutout.style.visibility = idleExitVisibility;
      }

      // Update scroll-driven scene text overlays (none visible during the water-ripple dissolve)
      SCENE_OVERLAYS.forEach((overlay, idx) => {
        const el = overlayRefs.current[idx];
        if (!el) return;
        const { opacity, translateY } = computeOverlayState(overlay, scrollPx);
        el.style.opacity = String(opacity);
        el.style.visibility = opacity <= 0.001 ? 'hidden' : 'visible';
        el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      });

      // Two-stage transition over the last 20% of clip3:
      // 1) Ripple the lake into a solid #F4F6F5 veil (0 -> RIPPLE_TO_SOLID_END)
      // 2) With the video hidden, fade out the solid #F4F6F5 veil to reveal the hero (RIPPLE_TO_SOLID_END -> 1)
      const rippleProgress =
        index === LAST_CLIP_INDEX
          ? Math.max(
              0,
              Math.min(
                1,
                (localProgress - RIPPLE_START_LOCAL_PROGRESS) / (1 - RIPPLE_START_LOCAL_PROGRESS)
              )
            )
          : 0;

      const phaseA = Math.max(0, Math.min(1, rippleProgress / RIPPLE_TO_SOLID_END));
      const phaseB = Math.max(
        0,
        Math.min(1, (rippleProgress - RIPPLE_TO_SOLID_END) / (1 - RIPPLE_TO_SOLID_END))
      );

      const stageOpacity = rippleProgress >= RIPPLE_TO_SOLID_END ? 0 : 1;
      const veilOpacity =
        rippleProgress <= 0
          ? 0
          : rippleProgress < RIPPLE_TO_SOLID_END
            ? smoothstep((phaseA - 0.1) / 0.9)
            : 1 - smoothstep(phaseB);

      const videoStage = videoStageRef.current;
      if (videoStage) {
        if (rippleProgress > 0.001 && rippleProgress < RIPPLE_TO_SOLID_END) {
          const easedRipple = smoothstep(phaseA);
          const freqX = (0.01 + phaseA * 0.008).toFixed(4);
          const freqY = (0.038 + phaseA * 0.028).toFixed(4);
          const dispScale = (easedRipple * 52).toFixed(2);
          const blurStd = (smoothstep((phaseA - 0.15) / 0.85) * 10).toFixed(2);
          const overscale = (1 + easedRipple * 0.06).toFixed(4);

          turbulenceRef.current?.setAttribute('baseFrequency', `${freqX} ${freqY}`);
          displacementRef.current?.setAttribute('scale', dispScale);
          blurRef.current?.setAttribute('stdDeviation', blurStd);

          videoStage.style.filter = `url(#${RIPPLE_FILTER_ID})`;
          videoStage.style.transform = `scale(${overscale})`;
        } else {
          videoStage.style.filter = '';
          videoStage.style.transform = '';
        }
        videoStage.style.opacity = String(stageOpacity);
      }

      const veil = veilRef.current;
      if (veil) {
        veil.style.opacity = String(veilOpacity);
        veil.style.visibility = veilOpacity <= 0.001 ? 'hidden' : 'visible';
      }

      const controls = controlsRef.current;
      if (controls) {
        const controlsOpacity = 1 - smoothstep(rippleProgress / 0.25);
        controls.style.opacity = String(controlsOpacity);
        controls.style.visibility = controlsOpacity <= 0.001 ? 'hidden' : 'visible';
      }

      const section = sectionRef.current;
      if (section) {
        const hidden = stageOpacity <= 0.001 && veilOpacity <= 0.001;
        section.style.visibility = hidden ? 'hidden' : 'visible';
        section.style.pointerEvents = hidden ? 'none' : 'auto';
        if (hidden && !hasCompletedRef.current) {
          hasCompletedRef.current = true;
          onComplete?.();
        }
      }

      syncLayerVisibility(index);
    },
    [syncLayerVisibility, onComplete]
  );

  // Schedule frame update via RAF so multiple ScrollTrigger ticks coalesce cleanly
  const scheduleFrameUpdate = useCallback(() => {
    if (rafIdRef.current !== null) return;
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null;
      applyProgressToVideos(desiredProgressRef.current);
    });
  }, [applyProgressToVideos]);

  const startIdleLoop = useCallback((restart: boolean) => {
    const idleVideo = idleVideoRef.current;
    if (!idleVideo) return;

    if (idleModeRef.current === 'entering' || idleModeRef.current === 'playing') {
      return;
    }

    if (restart && idleVideo.readyState >= 1) {
      idleVideo.currentTime = 0;
    }

    idleModeRef.current = 'entering';
    const playPromise = idleVideo.play();

    const revealIdle = () => {
      if (idleModeRef.current !== 'entering') {
        idleVideo.pause();
        idleVideo.style.opacity = '0';
        return;
      }
      idleModeRef.current = 'playing';
      if (idleVideo.readyState >= 2) {
        idleVideo.style.opacity = '1';
      } else {
        const showWhenReady = () => {
          if (idleModeRef.current === 'playing') {
            idleVideo.style.opacity = '1';
          }
        };
        idleVideo.addEventListener('playing', showWhenReady, { once: true });
        idleVideo.addEventListener('loadeddata', showWhenReady, { once: true });
      }
    };

    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(revealIdle).catch(() => {
        if (idleModeRef.current === 'entering') {
          idleModeRef.current = 'blocked';
          idleVideo.style.opacity = '0';
        }
      });
    } else {
      revealIdle();
    }
  }, []);

  const requestExitIdle = useCallback(() => {
    const mode = idleModeRef.current;
    if (mode === 'hidden') return;

    if (mode === 'blocked' || mode === 'entering') {
      completeExitIdle();
      return;
    }

    if (mode === 'playing') {
      idleModeRef.current = 'exiting';
    }
    scheduleFrameUpdate();
  }, [completeExitIdle, scheduleFrameUpdate]);

  // Manage idle loop autoplay at top of page (disabled under reduced motion)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const idleVideo = idleVideoRef.current;
    if (!idleVideo) return;

    idleVideo.setAttribute('webkit-playsinline', 'true');
    idleVideo.muted = true;
    idleVideo.playsInline = true;
    idleVideo.loop = true;

    if (window.scrollY <= 0) {
      startIdleLoop(false);
    } else {
      completeExitIdle();
    }

    return () => {
      idleModeRef.current = 'hidden';
      idleVideo.pause();
    };
  }, [prefersReducedMotion, startIdleLoop, completeExitIdle]);

  // Cancel any pending RAF on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, []);

  // iOS Safari unlock: play()+pause() on first user gesture so programmatic currentTime renders frames
  useEffect(() => {
    if (prefersReducedMotion) return;

    const unlockVideos = () => {
      if (iosUnlockedRef.current) return;
      iosUnlockedRef.current = true;

      videoRefs.current.forEach((video, idx) => {
        if (!video || Math.abs(idx - activeIndexRef.current) > 1) return;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              video.pause();
              scheduleFrameUpdate();
            })
            .catch(() => {
              // Ignore autoplay rejection; metadata/seeking will still proceed
            });
        }
      });
    };

    window.addEventListener('touchstart', unlockVideos, { passive: true, once: true });
    window.addEventListener('pointerdown', unlockVideos, { passive: true, once: true });

    return () => {
      window.removeEventListener('touchstart', unlockVideos);
      window.removeEventListener('pointerdown', unlockVideos);
    };
  }, [prefersReducedMotion, scheduleFrameUpdate]);

  // Manage windowed loading (prev, current, next only) and video event listeners
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    videoRefs.current.forEach((video, idx) => {
      if (!video) return;

      // Ensure webkit-playsinline for older iOS Safari versions
      video.setAttribute('webkit-playsinline', 'true');
      video.muted = true;
      video.playsInline = true;

      const inWindow = Math.abs(idx - activeIndex) <= 1;

      if (!inWindow) {
        video.pause();
        video.removeAttribute('src');
        video.load();
        return;
      }

      const handleLoadedMetadata = () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          realDurationsRef.current[idx] = video.duration;
        }
        // Prime boundary frames for adjacent clips so transitions have no flash
        if (idx > activeIndexRef.current) {
          safeSeek(video, 0.001, 0.001);
        } else if (idx < activeIndexRef.current) {
          const endFrame = Math.max(0, realDurationsRef.current[idx] - 0.05);
          safeSeek(video, endFrame, 0.05);
        }
        if (idx === activeIndexRef.current) {
          scheduleFrameUpdate();
        }
      };

      const handleLoadedData = () => {
        if (idx === activeIndexRef.current) {
          scheduleFrameUpdate();
        }
      };

      const handleSeeked = () => {
        if (idx === activeIndexRef.current) {
          if (video.readyState >= 2 && idleModeRef.current === 'exiting') {
            syncLayerVisibility(activeIndexRef.current, true);
          }
          // Ensure final resting frame matches latest desired progress after a fast scrub
          const videoProgress = Math.max(0, Math.min(1, desiredProgressRef.current));
          const { index, localProgress } = getSegmentAtProgress(videoProgress);
          if (index === idx) {
            const realDuration =
              Number.isFinite(video.duration) && video.duration > 0
                ? video.duration
                : realDurationsRef.current[idx];
            const maxTime = Math.max(0, realDuration - 0.02);
            const targetTime = Math.max(0, Math.min(maxTime, localProgress * realDuration));
            safeSeek(video, targetTime, SEEK_EPSILON * 2);
          }
          syncLayerVisibility(activeIndexRef.current);
        }
      };

      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      video.addEventListener('loadeddata', handleLoadedData);
      video.addEventListener('seeked', handleSeeked);

      // If metadata was already cached before listener attached
      if (video.readyState >= 1) {
        handleLoadedMetadata();
      }

      cleanups.push(() => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
        video.removeEventListener('loadeddata', handleLoadedData);
        video.removeEventListener('seeked', handleSeeked);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [activeIndex, scheduleFrameUpdate, syncLayerVisibility]);

  // One-time GSAP centre-outwards letter entrance + subtitle fade-in (disabled under reduced motion)
  useGSAP(
    () => {
      if (prefersReducedMotion || hasPlayedTitleIntroRef.current) return;

      const letters = titleLetterRefs.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );
      if (letters.length === 0) return;

      const center = (letters.length - 1) / 2;
      const tl = gsap.timeline({
        onComplete: () => {
          hasPlayedTitleIntroRef.current = true;
        },
      });

      letters.forEach((letter, idx) => {
        const offsetFromCenter = idx - center;
        const dist = Math.abs(offsetFromCenter);
        const fromX = offsetFromCenter * 26;
        const fromY = 42 + dist * 6;

        tl.fromTo(
          letter,
          {
            x: fromX,
            y: fromY,
            scale: 1.28,
            opacity: 0,
            filter: 'blur(12px)',
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.95,
            ease: 'power4.out',
            clearProps: 'filter',
          },
          dist * 0.09
        );
      });

      const subtitle = idleSubtitleRef.current;
      if (subtitle) {
        tl.fromTo(
          subtitle,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
          1.25
        );
      }
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] }
  );

  // GSAP ScrollTrigger scrub over INTRO_SCROLL_DISTANCE (fixed stage dissolves over sticky portfolio)
  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const scrubProxy = { progress: 0 };

      gsap.to(scrubProxy, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          start: 0,
          end: INTRO_SCROLL_DISTANCE,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress > 0 && window.scrollY > 0) {
              requestExitIdle();
            } else if (self.progress === 0 && window.scrollY <= 0) {
              startIdleLoop(true);
            }
          },
        },
        onUpdate: () => {
          desiredProgressRef.current = scrubProxy.progress;
          scheduleFrameUpdate();
        },
      });

      return () => {
        const section = sectionRef.current;
        if (section) {
          section.style.visibility = '';
          section.style.pointerEvents = '';
        }
        const videoStage = videoStageRef.current;
        if (videoStage) {
          videoStage.style.filter = '';
          videoStage.style.transform = '';
          videoStage.style.opacity = '1';
        }
        const veil = veilRef.current;
        if (veil) {
          veil.style.opacity = '0';
          veil.style.visibility = 'hidden';
        }
        const controls = controlsRef.current;
        if (controls) {
          controls.style.opacity = '1';
          controls.style.visibility = 'visible';
        }
        overlayRefs.current.forEach((el, idx) => {
          if (!el) return;
          const isInitial = Boolean(SCENE_OVERLAYS[idx]?.startsVisible);
          el.style.opacity = isInitial ? '1' : '0';
          el.style.visibility = isInitial ? 'visible' : 'hidden';
          el.style.transform = 'translate3d(0, 0, 0)';
        });
        const idleTitleWrap = idleTitleWrapRef.current;
        if (idleTitleWrap) {
          idleTitleWrap.style.opacity = '1';
          idleTitleWrap.style.visibility = 'visible';
          idleTitleWrap.style.transform = 'translate3d(0, 0, 0)';
        }
        const cutout = cutoutRef.current;
        if (cutout) {
          cutout.style.opacity = '1';
          cutout.style.visibility = 'visible';
        }
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion], revertOnUpdate: true }
  );

  const handleSkipIntro = () => {
    completeExitIdle();
    if (!hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onComplete?.();
    }
    if (!prefersReducedMotion && skipAnchorRef.current) {
      scrollToTarget(skipAnchorRef.current, false);
      return;
    }
    const target = document.getElementById(skipTargetId);
    if (target) {
      scrollToTarget(target, prefersReducedMotion);
    }
  };

  // Reduced-motion static fallback (no scroll pinning, zoom, or fade)
  if (prefersReducedMotion) {
    return (
      <section
        ref={sectionRef}
        aria-label="Cinematic introduction (reduced motion)"
        className="relative z-[60] h-dvh w-full overflow-hidden bg-black text-white"
      >
        <video
          src={INTRO_CLIPS[0].src}
          muted
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
        />
        {/* Static idle title behind mountain summit cutout (reduced motion) */}
        <div
          ref={idleTitlePosRef}
          style={{ top: SUMMIT_TOP_CSS }}
          className="pointer-events-none absolute inset-x-0 z-[10] flex -translate-y-full flex-col items-center px-3 select-none sm:px-0"
        >
          <p
            style={{ textShadow: IDLE_SUBTITLE_TEXT_SHADOW }}
            className="mb-3 text-center font-sans text-[14px] font-semibold uppercase tracking-[0.35em] text-white/90 sm:mb-4 sm:text-[16px] md:text-[18px]"
          >
            {IDLE_SUBTITLE_TEXT}
          </p>
          <p
            aria-label={IDLE_TITLE_TEXT}
            style={{ filter: IDLE_TITLE_DROP_SHADOW }}
            className={`${anton.className} flex w-full flex-col items-center whitespace-nowrap text-[clamp(4.2rem,28vw,9.5rem)] uppercase leading-[0.92] tracking-[0.01em] sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-baseline sm:text-[clamp(4.2rem,15.8vw,19rem)]`}
          >
            <span className="bg-gradient-to-b from-white to-[#d2e1ff] bg-clip-text text-transparent sm:justify-self-end sm:mr-[-0.01em]">
              ADITYA
            </span>
            <span aria-hidden="true" className="hidden sm:inline-block sm:w-[0.2em]" />
            <span
              ref={lowerLineRef}
              className="bg-gradient-to-b from-white to-[#d2e1ff] bg-clip-text text-transparent sm:justify-self-start"
            >
              KARKI
            </span>
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={FISHTAIL_CUTOUT_SRC}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 z-[20] h-full w-full select-none object-cover object-center"
        />
        <div className="relative z-50 flex h-full w-full flex-col items-center justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 pb-16 text-center">
          <p className="mb-4 text-sm text-slate-200">
            Scroll animation is paused because reduced motion is enabled.
          </p>
          <button
            type="button"
            onClick={handleSkipIntro}
            className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/60"
          >
            Skip intro
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Exact document scroll anchor at the end of the intro runway for "Skip intro" */}
      <div
        ref={skipAnchorRef}
        aria-hidden="true"
        style={{ top: INTRO_SCROLL_DISTANCE }}
        className="pointer-events-none absolute left-0 h-px w-px"
      />

      <section
        ref={sectionRef}
        aria-label="Scroll-controlled cinematic introduction"
        className="fixed inset-0 z-[60] h-dvh w-full overflow-hidden bg-transparent text-white"
      >
        {/* SVG water-ripple displacement + soften filter scrubbed over the last 20% of clip3 */}
        <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
          <defs>
            <filter
              id={RIPPLE_FILTER_ID}
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                ref={turbulenceRef}
                type="fractalNoise"
                baseFrequency="0.01 0.038"
                numOctaves={2}
                seed={3}
                result="noise"
              />
              <feDisplacementMap
                ref={displacementRef}
                in="SourceGraphic"
                in2="noise"
                scale={0}
                xChannelSelector="R"
                yChannelSelector="G"
                result="rippled"
              />
              <feGaussianBlur ref={blurRef} in="rippled" stdDeviation={0} />
            </filter>
          </defs>
        </svg>

        {/* Full-screen video stage (distorts & dissolves cleanly into the portfolio underneath) */}
        <div
          ref={videoStageRef}
          className="pointer-events-none absolute inset-0 bg-black will-change-[opacity,transform,filter]"
        >
          {/* Stacked full-screen video layers (prev / current / next loaded) */}
          {INTRO_CLIPS.map((clip, idx) => {
            const isFirst = idx === 0;
            const inWindow = Math.abs(idx - activeIndex) <= 1;
            return (
              <video
                key={clip.id}
                ref={(el) => {
                  videoRefs.current[idx] = el;
                  if (el && !el.dataset.layerInit) {
                    el.dataset.layerInit = '1';
                    el.style.opacity = isFirst ? '1' : '0';
                    el.style.zIndex = isFirst ? '2' : '0';
                  }
                }}
                src={inWindow ? clip.src : undefined}
                muted
                playsInline
                preload={inWindow ? 'auto' : 'none'}
                disablePictureInPicture
                disableRemotePlayback
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
              />
            );
          })}

          {/* Idle loop layer (clip00) with 0.3s crossfade over clip1 */}
          <video
            ref={(el) => {
              idleVideoRef.current = el;
              if (el && !el.dataset.layerInit) {
                el.dataset.layerInit = '1';
                el.style.opacity = '0';
                el.style.zIndex = '3';
              }
            }}
            src={IDLE_CLIP_SRC}
            muted
            playsInline
            loop
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300"
          />
        </div>

        {/* Solid #0E2A2F deep-water veil: lake ripples into solid water first, then fades out to reveal the hero */}
        <div
          ref={veilRef}
          aria-hidden="true"
          style={{ opacity: 0, visibility: 'hidden' }}
          className="pointer-events-none absolute inset-0 z-[25] bg-[#0E2A2F] will-change-[opacity]"
        />

      {/* Idle screen title ("ADITYA KARKI"), sandwiched between clip00 and mountain cutout */}
      <div
        ref={idleTitlePosRef}
        style={{ top: SUMMIT_TOP_CSS }}
        className="pointer-events-none absolute inset-x-0 z-[10] flex -translate-y-full justify-center px-3 select-none sm:px-0"
      >
        <div
          ref={idleTitleWrapRef}
          className="flex w-full flex-col items-center will-change-[opacity,transform]"
        >
          <p
            ref={idleSubtitleRef}
            style={{ textShadow: IDLE_SUBTITLE_TEXT_SHADOW }}
            className="mb-3 text-center font-sans text-[14px] font-semibold uppercase tracking-[0.35em] text-white/90 sm:mb-4 sm:text-[16px] md:text-[18px]"
          >
            {IDLE_SUBTITLE_TEXT}
          </p>
          <p
            aria-label={IDLE_TITLE_TEXT}
            style={{ filter: IDLE_TITLE_DROP_SHADOW }}
            className={`${anton.className} flex w-full flex-col items-center whitespace-nowrap text-[clamp(4.2rem,28vw,9.5rem)] uppercase leading-[0.92] tracking-[0.01em] sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-baseline sm:text-[clamp(4.2rem,15.8vw,19rem)]`}
          >
            <span className="sm:justify-self-end sm:mr-[-0.01em]">
              {IDLE_TITLE_LEFT.map((char, idx) => (
                <span
                  key={`left-${char}-${idx}`}
                  ref={(el) => {
                    titleLetterRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="inline-block bg-gradient-to-b from-white to-[#d2e1ff] bg-clip-text text-transparent will-change-[transform,opacity,filter]"
                >
                  {char}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="hidden sm:inline-block sm:w-[0.2em]" />
            <span ref={lowerLineRef} className="sm:justify-self-start">
              {IDLE_TITLE_RIGHT.map((char, idx) => (
                <span
                  key={`right-${char}-${idx}`}
                  ref={(el) => {
                    titleLetterRefs.current[IDLE_TITLE_LEFT.length + idx] = el;
                  }}
                  aria-hidden="true"
                  className="inline-block bg-gradient-to-b from-white to-[#d2e1ff] bg-clip-text text-transparent will-change-[transform,opacity,filter]"
                >
                  {char}
                </span>
              ))}
            </span>
          </p>
        </div>
      </div>

      {/* Foreground mountain summit cutout aligned 1:1 with the video frame */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={cutoutRef}
        src={FISHTAIL_CUTOUT_SRC}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute inset-0 z-[20] h-full w-full select-none object-cover object-center will-change-[opacity]"
      />

      {/* Scroll-driven scene text overlays */}
      <div className="pointer-events-none absolute inset-x-6 bottom-24 z-40 select-none sm:inset-x-10 sm:bottom-28">
        <div className="relative max-w-xl">
          {SCENE_OVERLAYS.map((overlay, idx) => {
            const isInitial = Boolean(overlay.startsVisible);
            return (
              <div
                key={overlay.id}
                ref={(el) => {
                  overlayRefs.current[idx] = el;
                  if (el && !el.dataset.overlayInit) {
                    el.dataset.overlayInit = '1';
                    el.style.opacity = isInitial ? '1' : '0';
                    el.style.visibility = isInitial ? 'visible' : 'hidden';
                    el.style.transform = isInitial
                      ? 'translate3d(0, 0, 0)'
                      : 'translate3d(0, 12px, 0)';
                  }
                }}
                style={{ textShadow: OVERLAY_TEXT_SHADOW }}
                className="absolute bottom-0 left-0 right-0 will-change-[opacity,transform]"
              >
                {overlay.secondary ? (
                  <>
                    <p className="font-sans text-3xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
                      {overlay.primary}
                    </p>
                    <p className="mt-2 font-sans text-base font-normal tracking-wide text-white/90 sm:text-xl md:text-2xl">
                      {overlay.secondary}
                    </p>
                  </>
                ) : (
                  <p className="font-sans text-2xl font-medium leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl">
                    {overlay.primary}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Skip intro button */}
      <div
        ref={controlsRef}
        className="pointer-events-none absolute inset-x-0 bottom-8 z-50 flex items-center justify-between px-6 sm:px-10"
      >
        <span className="rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 text-xs font-medium tracking-wide text-white/80 backdrop-blur-md">
          Scroll to explore
        </span>
        <button
          type="button"
          onClick={handleSkipIntro}
          className="pointer-events-auto cursor-pointer rounded-full border border-white/25 bg-black/55 px-5 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md transition-colors hover:bg-black/75 focus:outline-none focus:ring-2 focus:ring-white/70"
        >
          Skip intro
        </button>
      </div>
      </section>
    </>
  );
};

export default CinematicIntro;
