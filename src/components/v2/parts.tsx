import Link from "next/link";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import { cx } from "@/components/ui";

/** The page's width and side margins. */
export const wrap = "mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12";

export const h2 = "font-instrument text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl";

/**
 * Marks something to rise into place when it's scrolled to, a beat after whatever has a lower order. The page needs a
 * <ScrollReveal /> on it.
 */
export const rise = (order = 0) => ({ "data-reveal": "up", style: { "--i": order } as CSSProperties });

/** A page's main heading, coming in word by word. */
export function Headline({ children, className }: { children: string; className?: string }) {
  return (
    <h1 aria-label={children} className={cx("font-instrument font-medium leading-none tracking-[-0.04em]", className)}>
      {children.split(" ").map((word, i) => (
        <Fragment key={i}>
          {/* Each word rises from behind its own edge, clipped a little outside it so tall and low letters show. */}
          <span className="inline-block [clip-path:inset(-0.15em_-0.08em)]">
            <span style={{ "--order": i } as CSSProperties} className="inline-block motion-safe:animate-word">
              {word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </h1>
  );
}

const linkTones = {
  red: "decoration-brand-600 hover:text-brand-600",
  white: "decoration-white",
};

export function TextLink({ href, tone = "red", children }: { href: string; tone?: keyof typeof linkTones; children: ReactNode }) {
  return (
    <Link href={href} className={cx("text-lg font-semibold underline decoration-2 underline-offset-8 transition-colors", linkTones[tone])}>
      {children}
    </Link>
  );
}
