'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { scrollToTarget } from '@/components/SmoothScroll';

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
 * Full journey sequence durations (seconds): 8, 8, 4, 4, 11, 15.
 */
const IDLE_CLIP_SRC = '/videos/web/clip00.mp4';

const INTRO_CLIPS: readonly IntroClip[] = [
  { id: 'clip1', src: '/videos/web/clip1.mp4', duration: 8, label: 'Machhapuchhre' },
  { id: 'clip2', src: '/videos/web/clip2.mp4', duration: 8, label: 'Down through clouds' },
  { id: 'clip3', src: '/videos/web/clip3.mp4', duration: 4, label: 'Pokhara street' },
  { id: 'clip4', src: '/videos/web/clip4.mp4', duration: 4, label: 'House exterior' },
  { id: 'clip5', src: '/videos/web/clip5.mp4', duration: 11, label: 'Third-floor window' },
  { id: 'clip6', src: '/videos/web/clip6.mp4', duration: 15, label: 'Into laptop screen' },
];

const PX_PER_SECOND = 280;
const TOTAL_CONFIG_DURATION = INTRO_CLIPS.reduce((sum, clip) => sum + clip.duration, 0);
const TOTAL_SCROLL_DISTANCE = Math.round(TOTAL_CONFIG_DURATION * PX_PER_SECOND);
const LAST_CLIP_INDEX = INTRO_CLIPS.length - 1;
const ZOOM_VIEWPORT_MULTIPLIER = 1.5;
const FADE_VIEWPORT_MULTIPLIER = 1;
const MAX_CLIP6_SCALE = 1.9;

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
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  skipTargetId = 'intro-end',
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const idleVideoRef = useRef<HTMLVideoElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const realDurationsRef = useRef<number[]>(INTRO_CLIPS.map((c) => c.duration));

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
  // and apply clip6 zoom + end-of-pin stage fade
  const applyProgressToVideos = useCallback(
    (progress: number) => {
      const vh = typeof window !== 'undefined' && window.innerHeight > 0 ? window.innerHeight : 900;
      const zoomDistance = vh * ZOOM_VIEWPORT_MULTIPLIER;
      const fadeDistance = vh * FADE_VIEWPORT_MULTIPLIER;
      const totalDistance = TOTAL_SCROLL_DISTANCE + fadeDistance;
      const scrollPx = Math.max(0, Math.min(totalDistance, progress * totalDistance));

      const videoProgress = Math.max(0, Math.min(1, scrollPx / TOTAL_SCROLL_DISTANCE));
      const { index, localProgress } = getSegmentAtProgress(videoProgress);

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

      // Zoom clip6 from scale 1 to MAX_CLIP6_SCALE over the last 1.5 viewport heights of clip6
      const clip6Video = videoRefs.current[LAST_CLIP_INDEX];
      if (clip6Video) {
        const clip6StartPx = CLIP_SEGMENTS[LAST_CLIP_INDEX].start * TOTAL_SCROLL_DISTANCE;
        const zoomStartPx = Math.max(clip6StartPx, TOTAL_SCROLL_DISTANCE - zoomDistance);
        const zoomSpan = Math.max(1, TOTAL_SCROLL_DISTANCE - zoomStartPx);
        const zoomProgress = Math.max(0, Math.min(1, (scrollPx - zoomStartPx) / zoomSpan));
        const scale = 1 + (MAX_CLIP6_SCALE - 1) * zoomProgress;
        clip6Video.style.transformOrigin = '51% 50%';
        clip6Video.style.transform = `scale(${scale})`;
      }

      // Fade the whole intro stage over the final 1 viewport height of the pin
      const section = sectionRef.current;
      if (section) {
        const fadeProgress = Math.max(
          0,
          Math.min(1, (scrollPx - TOTAL_SCROLL_DISTANCE) / Math.max(1, fadeDistance))
        );
        const stageOpacity = 1 - fadeProgress;
        section.style.opacity = String(stageOpacity);
        section.style.visibility = stageOpacity <= 0.001 ? 'hidden' : 'visible';
      }

      syncLayerVisibility(index);
    },
    [syncLayerVisibility]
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
          const vh =
            typeof window !== 'undefined' && window.innerHeight > 0 ? window.innerHeight : 900;
          const totalDistance = TOTAL_SCROLL_DISTANCE + vh * FADE_VIEWPORT_MULTIPLIER;
          const videoProgress = Math.max(
            0,
            Math.min(1, (desiredProgressRef.current * totalDistance) / TOTAL_SCROLL_DISTANCE)
          );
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

  // GSAP ScrollTrigger pinning + scrub: 0.5 via @gsap/react (auto-cleans up on unmount)
  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const scrubProxy = { progress: 0 };

      gsap.to(scrubProxy, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${TOTAL_SCROLL_DISTANCE + Math.round(window.innerHeight * FADE_VIEWPORT_MULTIPLIER)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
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
          section.style.opacity = '';
          section.style.visibility = '';
        }
        const clip6Video = videoRefs.current[LAST_CLIP_INDEX];
        if (clip6Video) {
          clip6Video.style.transform = '';
          clip6Video.style.transformOrigin = '';
        }
      };
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion], revertOnUpdate: true }
  );

  const handleSkipIntro = () => {
    completeExitIdle();
    const target = document.getElementById(skipTargetId);
    if (target) {
      scrollToTarget(target, prefersReducedMotion);
    }
  };

  // Reduced-motion static fallback (no scroll pinning, zoom, or fade)
  if (prefersReducedMotion) {
    return (
      <section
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
          className="absolute inset-0 h-full w-full object-cover opacity-80"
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
    <section
      ref={sectionRef}
      aria-label="Scroll-controlled cinematic introduction"
      className="relative z-[60] h-dvh w-full overflow-hidden bg-black text-white"
    >
      {/* Stacked full-screen video layers (prev / current / next loaded) */}
      {INTRO_CLIPS.map((clip, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === LAST_CLIP_INDEX;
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
                if (isLast) {
                  el.style.transformOrigin = '51% 50%';
                }
              }
            }}
            src={inWindow ? clip.src : undefined}
            muted
            playsInline
            preload={inWindow ? 'auto' : 'none'}
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden="true"
            className={
              isLast
                ? 'pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform'
                : 'pointer-events-none absolute inset-0 h-full w-full object-cover'
            }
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
        className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
      />

      {/* Skip intro button */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-50 flex items-center justify-between px-6 sm:px-10">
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
  );
};

export default CinematicIntro;
