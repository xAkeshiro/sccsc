"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cx } from "@/components/ui";
import type { Photo } from "@/content/v2";
import { Seal } from "./seal";

const PHOTO_TILES = ["friends", "art", "playing", "reading"] as const;
type PhotoTile = (typeof PHOTO_TILES)[number];

/** Column, row, width and height on a 3 x 3 grid. */
type Box = [column: number, row: number, width: number, height: number];
type Layout = Record<PhotoTile | "seal", Box> & {
  /** Which facts are up. Each always pops up in its own cell (FACT_CELLS). */
  facts: number[];
};

/**
 * The arrangements the mosaic moves through, over and over. Each fills the grid exactly, and differs from the one before
 * by a few tiles sliding or stretching into space their neighbors give up, so nothing has to jump across anything else.
 * Facts take single cells, always as squares. If you change one, check that all nine cells are still covered once.
 */
const LAYOUTS: Layout[] = [
  // friends friends seal / friends friends art / playing FACT reading
  { friends: [0, 0, 2, 2], seal: [2, 0, 1, 1], art: [2, 1, 1, 1], playing: [0, 2, 1, 1], reading: [2, 2, 1, 1], facts: [0] },
  // friends friends seal / playing FACT art / playing FACT reading
  { friends: [0, 0, 2, 1], seal: [2, 0, 1, 1], art: [2, 1, 1, 1], playing: [0, 1, 1, 2], reading: [2, 2, 1, 1], facts: [0, 1] },
  // friends friends seal / playing FACT art / playing reading reading
  { friends: [0, 0, 2, 1], seal: [2, 0, 1, 1], art: [2, 1, 1, 1], playing: [0, 1, 1, 2], reading: [1, 2, 2, 1], facts: [1] },
  // friends seal art / playing FACT art / playing reading reading
  { friends: [0, 0, 1, 1], seal: [1, 0, 1, 1], art: [2, 0, 1, 2], playing: [0, 1, 1, 2], reading: [1, 2, 2, 1], facts: [1] },
  // friends friends art / playing seal art / playing FACT reading
  { friends: [0, 0, 2, 1], seal: [1, 1, 1, 1], art: [2, 0, 1, 2], playing: [0, 1, 1, 2], reading: [2, 2, 1, 1], facts: [2] },
  // friends art art / seal art art / playing FACT reading
  { friends: [0, 0, 1, 1], seal: [0, 1, 1, 1], art: [1, 0, 2, 2], playing: [0, 2, 1, 1], reading: [2, 2, 1, 1], facts: [2] },
  // friends FACT art / playing seal art / playing FACT reading
  { friends: [0, 0, 1, 1], seal: [1, 1, 1, 1], art: [2, 0, 1, 2], playing: [0, 1, 1, 2], reading: [2, 2, 1, 1], facts: [2, 3] },
  // friends FACT art / playing seal art / playing reading reading
  { friends: [0, 0, 1, 1], seal: [1, 1, 1, 1], art: [2, 0, 1, 2], playing: [0, 1, 1, 2], reading: [1, 2, 2, 1], facts: [3] },
  // friends seal art / playing FACT art / playing reading reading
  { friends: [0, 0, 1, 1], seal: [1, 0, 1, 1], art: [2, 0, 1, 2], playing: [0, 1, 1, 2], reading: [1, 2, 2, 1], facts: [4] },
  // friends friends seal / playing FACT art / playing reading reading
  { friends: [0, 0, 2, 1], seal: [2, 0, 1, 1], art: [2, 1, 1, 1], playing: [0, 1, 1, 2], reading: [1, 2, 2, 1], facts: [4] },
  // friends friends seal / playing FACT art / playing FACT reading
  { friends: [0, 0, 2, 1], seal: [2, 0, 1, 1], art: [2, 1, 1, 1], playing: [0, 1, 1, 2], reading: [2, 2, 1, 1], facts: [4, 0] },
];

const FACT_CELLS: Box[] = [
  [1, 2, 1, 1],
  [1, 1, 1, 1],
  [1, 2, 1, 1],
  [1, 0, 1, 1],
  [1, 1, 1, 1],
];
/** Facts that are up together never share a color. */
const FACT_COLORS = ["bg-sun-400", "bg-accent-600 text-white", "bg-sun-400", "bg-accent-600 text-white", "bg-accent-600 text-white"];

/** From one arrangement to the next: a second of moving, then time to look. */
const STEP_MS = 2800;

const GAP = "6px";
function place([column, row, width, height]: Box): CSSProperties {
  const cell = `((100% - 2 * ${GAP}) / 3)`;
  const from = (n: number) => `calc(${n} * (${cell} + ${GAP}))`;
  const across = (n: number) => `calc(${n} * ${cell} + ${n - 1} * ${GAP})`;
  return { left: from(column), top: from(row), width: across(width), height: across(height) };
}
const gliding = "absolute transition-[left,top,width,height] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)]";

const reducedMotion = "(prefers-reduced-motion: reduce)";
function watchMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * The hero's mosaic of seals, photos and facts, which keeps rearranging itself. People who ask for less motion get the
 * first arrangement, still, and so does the server. Screen readers get the facts as a plain list.
 */
export function HeroMosaic({
  photos,
  facts,
}: {
  photos: Record<PhotoTile, Photo[]>;
  facts: readonly { value: string; label: string }[];
}) {
  const moving = useSyncExternalStore(
    watchMotion,
    () => !window.matchMedia(reducedMotion).matches,
    () => false,
  );
  const [paused, setPaused] = useState(false);
  // The button stays out of sight until someone points at the mosaic, taps it, or tabs to the button.
  const [tapped, setTapped] = useState(false);
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState<Record<PhotoTile, { now: number; before: number }>>(() => ({
    friends: { now: 0, before: 0 },
    art: { now: 0, before: 0 },
    playing: { now: 0, before: 0 },
    reading: { now: 0, before: 0 },
  }));
  const at = useRef(0);
  const current = useRef(shown);
  const loaded = useRef(new Set<string>());
  /** For each tile, the move at which each photo was last on show. */
  const lastShown = useRef<Record<PhotoTile, Record<number, number>>>({ friends: {}, art: {}, playing: {}, reading: {} });
  const moves = useRef(0);
  const mosaic = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moving || paused) return;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (mosaic.current) observer.observe(mosaic.current);

    const timer = setInterval(() => {
      if (!visible || document.hidden) return;
      const from = LAYOUTS[at.current];
      at.current = (at.current + 1) % LAYOUTS.length;
      const to = LAYOUTS[at.current];
      setStep(at.current);

      // Each tile that changes shape fades, as it goes, to the photo it showed longest ago that suits its new shape.
      moves.current++;
      const next = { ...current.current };
      for (const tile of PHOTO_TILES) {
        const [, , width, height] = to[tile];
        if (from[tile][2] === width && from[tile][3] === height) continue;
        const { now } = next[tile];
        const seen = lastShown.current[tile];
        // Never fade to a photo that hasn't arrived; with nothing else ready, the tile keeps the one it has.
        const ready = photos[tile]
          .map((_, i) => i)
          .filter((i) => i !== now && loaded.current.has(photos[tile][i].src ?? "") && ((width === 1 && height === 1) || !photos[tile][i].smallOnly))
          .sort((a, b) => (seen[a] ?? -1) - (seen[b] ?? -1));
        if (ready.length === 0) continue;
        seen[now] = moves.current;
        next[tile] = { now: ready[0], before: now };
      }
      current.current = next;
      setShown(next);
    }, STEP_MS);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [moving, paused, photos]);

  useEffect(() => {
    if (!tapped) return;
    const timer = setTimeout(() => setTapped(false), 4000);
    return () => clearTimeout(timer);
  }, [tapped, paused]);

  const layout = LAYOUTS[moving ? step : 0];

  return (
    <div className="lg:py-1.5">
      <ul className="sr-only">
        {facts.map((fact) => (
          <li key={fact.value}>
            {fact.value} {fact.label}
          </li>
        ))}
      </ul>
      <div
        ref={mosaic}
        onPointerUp={(event) => event.pointerType === "touch" && setTapped(true)}
        className="group/mosaic relative aspect-square"
      >
        {PHOTO_TILES.map((tile, order) => (
          <div
            key={tile}
            style={{ ...place(layout[tile]), "--order": order } as CSSProperties}
            className={cx(gliding, "isolate overflow-hidden bg-ink-100 motion-safe:animate-tile")}
          >
            {photos[tile].map((photo, i) => {
              // The other photos load once the page is running, and only if they'll be shown.
              if (!photo.src || (i > 0 && !moving)) return null;
              const { now, before } = shown[tile];
              return (
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={i === now ? photo.alt : ""}
                  aria-hidden={i !== now}
                  fill
                  sizes="(min-width: 1440px) 480px, (min-width: 1024px) 33vw, 67vw"
                  loading="eager"
                  fetchPriority={i === 0 ? "high" : "low"}
                  onLoad={() => loaded.current.add(photo.src!)}
                  style={{ objectPosition: photo.position }}
                  className={cx(
                    "object-cover",
                    // The new photo fades in over the old one, which stays put underneath until it's covered. It takes the same
                    // second as the tile's change of shape.
                    i === now && "z-20 scale-100 opacity-100 transition-[opacity,scale] ease-[cubic-bezier(0.65,0,0.35,1)]",
                    // A small-only photo is covered before its tile has stretched, and waits to appear until it has nearly shrunk.
                    i === now &&
                      (photo.smallOnly
                        ? "delay-[450ms] duration-[550ms,950ms]"
                        : photos[tile][before].smallOnly
                          ? "duration-[450ms,1400ms]"
                          : "duration-[1000ms,1400ms]"),
                    i !== now && i === before && "z-10 scale-100 opacity-100",
                    i !== now && i !== before && "scale-110 opacity-0",
                  )}
                />
              );
            })}
          </div>
        ))}

        <div aria-hidden style={place(layout.seal)} className={cx(gliding, "z-10")}>
          <Seal className="size-full motion-safe:animate-stamp" />
        </div>

        {facts.map((fact, i) => {
          const up = layout.facts.includes(i);
          return (
            <div
              key={fact.value}
              aria-hidden
              style={{ ...place(FACT_CELLS[i]), "--order": PHOTO_TILES.length } as CSSProperties}
              className={cx(
                "absolute z-20 flex flex-col justify-end p-3 sm:p-5",
                FACT_COLORS[i],
                i === 0 && "motion-safe:animate-tile",
                // Pops up a little past full size once its cell has mostly cleared, and shrinks away quickly.
                "transition-[scale,rotate]",
                up
                  ? "scale-100 rotate-0 delay-[350ms] duration-[650ms] ease-[cubic-bezier(0.3,1.5,0.5,1)]"
                  : "scale-0 -rotate-12 duration-[400ms] ease-in",
              )}
            >
              <p className="font-garamond-text text-[clamp(1.85rem,4vw,3.9rem)] leading-none tracking-tight">{fact.value}</p>
              <p className="mt-1 text-xs font-medium leading-snug sm:text-base">{fact.label}</p>
            </div>
          );
        })}

        {moving && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className={cx(
              "absolute left-2 top-2 z-30 grid size-10 place-items-center bg-ink-900/75 text-white transition-[opacity,background-color] duration-300 hover:bg-ink-900",
              "focus-visible:opacity-100 group-hover/mosaic:pointer-events-auto group-hover/mosaic:opacity-100",
              tapped ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            {paused ? <Play className="size-4 fill-current" /> : <Pause className="size-4 fill-current" />}
            <span className="sr-only">{paused ? "Start the moving pictures" : "Stop the moving pictures"}</span>
          </button>
        )}
      </div>
    </div>
  );
}
