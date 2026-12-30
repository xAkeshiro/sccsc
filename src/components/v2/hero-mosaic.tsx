"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cx } from "@/components/ui";
import type { Photo } from "@/content/v2";
import { Seal } from "./seal";

/** One square changes at a time, this far apart, so each photo stays up for four turns. */
const TURN_MS = 1900;
const SQUARES = ["large", "right", "top", "left"] as const;
type Square = (typeof SQUARES)[number];

const reducedMotion = "(prefers-reduced-motion: reduce)";
function watchMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * The hero's squares, like seals pressed side by side. The photo squares take turns fading to their next photo; the seal
 * and the number stay put. People who ask for less motion see the first photos only, and so does the server.
 */
export function HeroMosaic({ photos }: { photos: Record<Square, Photo[]> }) {
  const moving = useSyncExternalStore(
    watchMotion,
    () => !window.matchMedia(reducedMotion).matches,
    () => false,
  );
  const [paused, setPaused] = useState(false);
  const [shown, setShown] = useState<Record<Square, { now: number; before: number }>>(() => ({
    large: { now: 0, before: 0 },
    top: { now: 0, before: 0 },
    left: { now: 0, before: 0 },
    right: { now: 0, before: 0 },
  }));
  const turn = useRef(0);
  const current = useRef(shown);
  const loaded = useRef(new Set<string>());
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moving || paused) return;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (grid.current) observer.observe(grid.current);

    const timer = setInterval(() => {
      if (!visible || document.hidden) return;
      const square = SQUARES[turn.current % SQUARES.length];
      turn.current++;
      const { now } = current.current[square];
      const next = (now + 1) % photos[square].length;
      // Never fade to a photo that hasn't arrived; this square just tries again on its next turn.
      const src = photos[square][next].src;
      if (next === now || !src || !loaded.current.has(src)) return;
      current.current = { ...current.current, [square]: { now: next, before: now } };
      setShown(current.current);
    }, TURN_MS);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [moving, paused, photos]);

  const square = (name: Square, order: number, sizes: string, className?: string) => (
    <div style={{ "--order": order } as CSSProperties} className={cx("relative aspect-square overflow-hidden bg-ink-100 motion-safe:animate-tile", className)}>
      {photos[name].map((photo, i) => {
        // The other photos load once the page is running, and only if they'll be shown.
        if (!photo.src || (i > 0 && !moving)) return null;
        const { now, before } = shown[name];
        return (
          <Image
            key={photo.src}
            src={photo.src}
            alt={i === now ? photo.alt : ""}
            aria-hidden={i !== now}
            fill
            sizes={sizes}
            loading="eager"
            fetchPriority={i === 0 ? "high" : "low"}
            onLoad={() => loaded.current.add(photo.src!)}
            style={{ objectPosition: photo.position }}
            className={cx(
              "object-cover",
              // The new photo fades in over the old one, which stays put underneath until it's covered.
              i === now && "z-20 scale-100 opacity-100 transition-[opacity,scale] duration-[1000ms,2200ms] ease-out",
              i !== now && i === before && "z-10 scale-100 opacity-100",
              i !== now && i !== before && "scale-110 opacity-0",
            )}
          />
        );
      })}
    </div>
  );

  return (
    <div ref={grid} className="relative grid grid-cols-3 gap-1.5 lg:py-1.5">
      {square("large", 0, "(min-width: 1024px) 33vw, 67vw", "col-span-2 row-span-2")}
      <Seal className="aspect-square w-full motion-safe:animate-stamp" />
      {square("top", 1, "(min-width: 1024px) 17vw, 33vw")}
      {square("left", 2, "(min-width: 1024px) 17vw, 33vw")}
      <div
        style={{ "--order": 3 } as CSSProperties}
        className="flex aspect-square flex-col justify-end bg-accent-600 p-3 text-white motion-safe:animate-tile sm:p-5"
      >
        <p className="font-garamond-text text-[clamp(1.85rem,4vw,3.9rem)] leading-none tracking-tight">13,000+</p>
        <p className="mt-1 text-xs font-medium leading-snug sm:text-base">students every school day</p>
      </div>
      {square("right", 4, "(min-width: 1024px) 17vw, 33vw")}
      {moving && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="absolute left-2 top-2 z-30 grid size-10 place-items-center bg-ink-900/75 text-white transition-colors hover:bg-ink-900 lg:top-3.5"
        >
          {paused ? <Play className="size-4 fill-current" /> : <Pause className="size-4 fill-current" />}
          <span className="sr-only">{paused ? "Play the photos" : "Pause the photos"}</span>
        </button>
      )}
    </div>
  );
}
