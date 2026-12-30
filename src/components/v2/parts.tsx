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

/**
 * A page's main heading, coming in word by word. A line break in it stays one on the page. `serif` sets it in the logo's
 * Garamond, for where the Center comes from.
 */
export function Headline({ children, serif, className }: { children: string; serif?: boolean; className?: string }) {
  let order = 0;
  return (
    <h1 aria-label={children.replace(/\n/g, " ")} className={cx(serif ? "font-garamond-text font-normal leading-[0.95] tracking-[-0.025em]" : "font-instrument font-medium leading-none tracking-[-0.04em]", className)}>
      {children.split("\n").map((line, l) => (
        <Fragment key={l}>
          {l > 0 && <br />}
          {line.split(" ").map((word, i) => (
            <Fragment key={i}>
              {/* Each word rises from behind its own edge, clipped a little outside it so tall and low letters show. */}
              <span className="inline-block [clip-path:inset(-0.15em_-0.08em)]">
                <span style={{ "--order": order++ } as CSSProperties} className="inline-block motion-safe:animate-word">
                  {word}
                </span>
              </span>{" "}
            </Fragment>
          ))}
        </Fragment>
      ))}
    </h1>
  );
}

/** A big button's size and shape; add its colors. */
export const button = "inline-flex items-center gap-2 px-7 py-4 text-lg font-semibold transition-colors";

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
