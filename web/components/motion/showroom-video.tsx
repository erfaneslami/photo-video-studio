"use client";

import { prefersReducedMotion } from "@/lib/motion";
import { useEffect, useRef } from "react";

type ShowroomVideoProps = {
  posterSrc: string;
  posterAlt: string;
  videoSrc: string | null;
  width: number;
  height: number;
};

const MAX_PLAYING = 3;
const playing = new Set<HTMLVideoElement>();

function releaseSlot(video: HTMLVideoElement) {
  playing.delete(video);
}

function claimSlot(video: HTMLVideoElement): boolean {
  if (playing.has(video)) return true;
  if (playing.size >= MAX_PLAYING) {
    const farthest = playing.values().next().value;
    if (farthest) {
      farthest.pause();
      releaseSlot(farthest);
    }
  }
  if (playing.size >= MAX_PLAYING) return false;
  playing.add(video);
  return true;
}

/**
 * Lazy muted in-view loop. Caps concurrent plays; poster-only under reduced motion.
 */
export function ShowroomVideo({
  posterSrc,
  posterAlt,
  videoSrc,
  width,
  height,
}: ShowroomVideoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sourceAttached = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;
    if (prefersReducedMotion() || !videoSrc) return;

    const ensureSource = () => {
      if (sourceAttached.current || !videoSrc) return;
      video.src = videoSrc;
      video.load();
      sourceAttached.current = true;
    };

    const tryPlay = async () => {
      ensureSource();
      if (!claimSlot(video)) return;
      video.muted = true;
      try {
        await video.play();
      } catch {
        releaseSlot(video);
      }
    };

    const stop = () => {
      video.pause();
      releaseSlot(video);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            void tryPlay();
          } else {
            stop();
          }
        }
      },
      { threshold: [0, 0.45, 0.75], rootMargin: "10% 0px" },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      stop();
    };
  }, [videoSrc]);

  return (
    <div
      ref={rootRef}
      data-showroom-media
      className="relative aspect-[4/3] w-full overflow-hidden bg-surface"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- poster behind lazy video */}
      <img
        src={posterSrc}
        alt={posterAlt}
        width={width}
        height={height}
        className="absolute inset-0 h-full w-full object-cover"
        decoding="async"
        loading="lazy"
      />
      {videoSrc ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
          loop
          preload="none"
          poster={posterSrc}
          aria-label={posterAlt}
        />
      ) : null}
    </div>
  );
}
