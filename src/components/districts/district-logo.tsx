"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { cx } from "@/components/ui";
import type { DistrictLogoArt, Piece } from "@/lib/district-logos";
import styles from "./districts.module.css";

/**
 * A district's logo that plays its animation once, when it scrolls into view. Decorative: the district's name is
 * written next to it. It holds its space until then, and nothing moves for people who ask their device for less motion.
 */
export function DistrictLogo({ logo, className }: { logo: DistrictLogoArt; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const [, , width, height] = logo.view;
  // Multiplied onto the page, so the pictures' white backgrounds don't cover anything as the pieces move.
  return (
    <div ref={ref} aria-hidden className={cx("relative mix-blend-multiply", className)} style={{ aspectRatio: `${width} / ${height}` }}>
      {seen ? (
        <AnimatedLogo logo={logo} />
      ) : (
        <noscript>
          <svg viewBox={logo.view.join(" ")} className="size-full">
            <image href={logo.src} width={logo.width} height={logo.height} />
          </svg>
        </noscript>
      )}
    </div>
  );
}

/**
 * The one picture shown as several clipped pieces, each fading, popping or wiping in at its own moment
 * (src/lib/district-logos.ts has the cut lines and the times).
 */
function AnimatedLogo({ logo }: { logo: DistrictLogoArt }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { src, width, height, view, pieces } = logo;

  const last = Math.max(...pieces.map((p) => p.at + p.for));
  return (
    <svg viewBox={view.join(" ")} className="size-full overflow-visible">
      <defs>
        {pieces.map((p, i) => (
          <clipPath key={i} id={`${uid}c${i}`}>
            {p.boxes.map(([l, t, r, b], k) =>
              p.round ? <ellipse key={k} cx={(l + r) / 2} cy={(t + b) / 2} rx={(r - l) / 2} ry={(b - t) / 2} /> : <rect key={k} x={l} y={t} width={r - l} height={b - t} />,
            )}
          </clipPath>
        ))}
        {pieces.map((p, i) => {
          if (p.motion !== "wipe-right" && p.motion !== "wipe-down") return null;
          const [l, t, r, b] = bounds(p);
          // The wipe's leading edge is soft, as in the video: a gradient a fifth of the piece wide runs ahead of it.
          const across = p.motion === "wipe-right";
          const soft = (across ? r - l : b - t) * 0.22;
          return (
            <mask key={i} id={`${uid}m${i}`} maskUnits="userSpaceOnUse" x={l - 2} y={t - 2} width={r - l + 4} height={b - t + 4}>
              <linearGradient id={`${uid}g${i}`} x1="0" y1="0" x2={across ? "1" : "0"} y2={across ? "0" : "1"}>
                <stop offset="0" stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <g
                className={across ? styles.wipeRight : styles.wipeDown}
                style={{ "--at": `${p.at}s`, "--for": `${p.for}s`, "--span": `${(across ? r - l : b - t) + soft}px` } as CSSProperties}
              >
                {across ? (
                  <>
                    <rect x={l - (r - l) - soft - 8} y={t - 2} width={r - l + 8} height={b - t + 4} fill="#fff" />
                    <rect x={l - soft} y={t - 2} width={soft} height={b - t + 4} fill={`url(#${uid}g${i})`} />
                  </>
                ) : (
                  <>
                    <rect x={l - 2} y={t - (b - t) - soft - 8} width={r - l + 4} height={b - t + 8} fill="#fff" />
                    <rect x={l - 2} y={t - soft} width={r - l + 4} height={soft} fill={`url(#${uid}g${i})`} />
                  </>
                )}
              </g>
            </mask>
          );
        })}
      </defs>

      {pieces.map((p, i) => {
        const [l, t, r, b] = bounds(p);
        const [ox, oy] = p.origin ?? [(l + r) / 2, (t + b) / 2];
        const wipe = p.motion === "wipe-right" || p.motion === "wipe-down";
        const style = {
          "--at": `${p.at}s`,
          "--for": `${p.for}s`,
          "--by": `${p.by ?? 20}px`,
          "--turn": `${p.turn ?? 0}deg`,
          "--peak": p.peak ?? 1.14,
          transformOrigin: `${ox}px ${oy}px`,
        } as CSSProperties;
        const picture = (
          <g clipPath={`url(#${uid}c${i})`}>
            <image href={src} width={width} height={height} />
          </g>
        );
        return wipe ? (
          <g key={i} mask={`url(#${uid}m${i})`}>
            {picture}
          </g>
        ) : (
          <g key={i} className={styles[CLASS[p.motion]]} style={style}>
            {picture}
          </g>
        );
      })}

      {/* The whole picture, once every piece has settled: covers any hairline between pieces, and anything a browser couldn't animate. */}
      <image href={src} width={width} height={height} className={styles.whole} style={{ "--at": `${last + 0.05}s` } as CSSProperties} />
    </svg>
  );
}

const CLASS: Record<Piece["motion"], string> = {
  "wipe-right": "wipeRight",
  "wipe-down": "wipeDown",
  rise: "rise",
  "from-left": "fromLeft",
  "from-right": "fromRight",
  pop: "pop",
  "spin-pop": "spinPop",
  "grow-x": "growX",
};

/** The box around all of a piece's boxes. */
function bounds(p: Piece): [number, number, number, number] {
  return [Math.min(...p.boxes.map((b) => b[0])), Math.min(...p.boxes.map((b) => b[1])), Math.max(...p.boxes.map((b) => b[2])), Math.max(...p.boxes.map((b) => b[3]))];
}
