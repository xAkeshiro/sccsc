import type { CSSProperties } from "react";
import { cx } from "@/components/ui";

/**
 * The mark from the Center's logo: a seal with a thin white keyline around the character 心
 * ("heart"). Traced from public/brand/sccsc-logo-2026.png.
 * TODO(client): replace HEART with the path from a vector (SVG) copy of the logo, if there is one.
 */
const HEART =
  "M71.9 82.9C70.2 82.7 69.2 82.6 68.1 82.6C66.8 82.6 64.8 82.5 61.6 82.2C61.0 82.2 59.7 82.0 58.8 81.8C57.9 81.6 56.6 81.4 55.8 81.3C47.0 79.7 35.9 69.0 31.8 58.0C31.6 57.5 31.4 57.0 31.3 56.9C31.0 56.3 30.0 53.4 29.2 50.5C28.6 48.1 28.7 46.7 29.6 45.9C30.6 45.1 31.7 46.2 32.7 49.2C33.0 49.9 33.4 50.9 33.6 51.5C33.9 52.0 34.1 52.5 34.1 52.5C34.1 52.8 36.7 57.9 37.5 59.2C42.7 67.1 47.0 70.2 54.8 71.4C55.7 71.5 56.8 71.7 57.3 71.8C59.6 72.3 60.2 72.4 63.4 72.6C67.7 72.8 69.8 72.3 71.0 70.7C71.8 69.6 71.8 67.0 70.9 63.4C70.2 60.4 70.1 56.4 70.8 56.0C71.5 55.6 72.4 56.6 73.5 59.2C74.0 60.3 75.5 63.3 76.0 64.2C76.2 64.5 76.6 65.3 76.9 65.8C78.4 68.5 79.7 70.4 81.4 72.4C82.3 73.4 83.0 74.6 83.3 75.6C83.5 76.5 83.5 79.9 83.2 80.5C82.7 81.6 81.7 82.3 80.2 82.8C79.7 82.9 72.8 83.0 71.9 82.9ZM17.8 69.8C16.7 69.2 15.4 66.5 14.5 62.9C14.3 61.9 14.4 57.2 14.6 56.4C14.7 56.0 15.0 55.0 15.2 54.2C15.4 53.3 15.7 52.5 16.0 51.8C17.3 49.1 17.6 48.0 17.6 45.5C17.6 42.7 17.8 41.8 18.5 41.2C19.6 40.1 20.3 41.4 20.9 45.8C21.0 46.3 21.2 47.7 21.4 48.7C21.6 49.7 21.8 51.3 21.9 52.2C21.9 53.1 22.0 53.9 22.1 54.1C22.1 54.2 22.1 55.7 22.2 57.4C22.3 61.8 22.2 63.5 21.4 65.8C20.3 69.2 19.1 70.5 17.8 69.8ZM50.3 43.1C49.9 43.0 49.2 42.3 48.8 41.7C48.3 40.9 46.4 37.2 46.1 36.3C45.9 35.9 45.7 35.3 45.6 35.0C44.5 32.6 43.0 26.9 42.9 24.6C42.8 24.2 42.7 23.3 42.7 22.7C42.3 19.6 43.2 17.7 44.7 18.5C45.5 18.9 46.6 20.5 47.4 22.5C48.2 24.5 49.6 26.6 50.3 27.1C51.0 27.5 51.4 27.4 52.6 26.6C54.2 25.5 55.0 25.5 55.6 26.5C56.0 27.3 55.8 28.2 54.5 31.2C53.6 33.3 53.1 35.4 52.9 37.8C52.7 41.1 52.5 41.7 51.9 42.5C51.5 43.0 50.9 43.2 50.3 43.1ZM82.7 40.9C81.9 40.5 80.9 39.2 75.4 32.4C74.8 31.7 74.0 30.7 73.5 30.2C69.8 25.9 69.3 22.0 72.6 22.1C73.9 22.1 75.1 22.6 78.0 24.5C82.3 27.4 85.2 30.5 85.7 32.8C86.0 34.2 85.7 38.6 85.3 39.6C84.7 40.9 83.7 41.4 82.7 40.9Z";

/** Its four strokes in the order they're written: left dot, the long sweep, middle dot, right dot. */
const STROKES = (([sweep, left, middle, right]) => [left, sweep, middle, right])(HEART.split(/(?=M)/));

/**
 * Just the character, in the current text color. It's written stroke by stroke when it's scrolled to or, with `written`, as
 * the page opens.
 */
export function Heart({ written, className }: { written?: boolean; className?: string }) {
  return (
    <svg viewBox="14 14 72 72" aria-hidden data-reveal={written ? undefined : "strokes"} className={cx("fill-current", className)}>
      {STROKES.map((stroke, i) => (
        // The strokes after the sweep wait for it: it takes longer.
        <path
          key={i}
          d={stroke}
          data-across={i === 1 ? "" : undefined}
          style={{ "--i": i > 1 ? i + 1 : i } as CSSProperties}
          className={written ? (i === 1 ? "motion-safe:animate-stroke-across" : "motion-safe:animate-stroke") : undefined}
        />
      ))}
    </svg>
  );
}

/** The whole seal. Decorative; the logo next to it already names the Center. */
export function Seal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <rect width="100" height="100" className="fill-brand-600" />
      <rect x="7" y="7" width="86" height="86" className="fill-none stroke-white" strokeWidth="1" />
      <path d={HEART} className="fill-white" />
    </svg>
  );
}
