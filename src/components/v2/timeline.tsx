"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "@/components/ui";

type Entry = { year: string; title: string; body: string; visual: ReactNode };

/**
 * The Center's history. On wide screens a big year stays beside it, and its digits roll to match whichever entry is
 * halfway up the screen, while a line fills in behind them. On phones each entry simply has its own year.
 */
export function Timeline({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!list.current) return;
    const items = [...list.current.children];
    const observer = new IntersectionObserver(
      (changes) => {
        for (const change of changes) if (change.isIntersecting) setActive(items.indexOf(change.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const item of items) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid gap-x-16 lg:grid-cols-[1fr_1.05fr]">
      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-[calc(50vh-6rem)]">
          <BigYear years={entries.map((entry) => entry.year)} active={active} />
        </div>
      </div>
      <div className="relative">
        <span aria-hidden className="absolute bottom-0 left-0 top-2 w-0.5 bg-accent-200" />
        <span
          aria-hidden
          style={{ scale: `1 ${active === entries.length - 1 ? 1 : (active + 0.5) / entries.length}` }}
          className="absolute bottom-0 left-0 top-2 w-0.5 origin-top bg-brand-600 transition-[scale] duration-700 ease-out"
        />
        <ol ref={list}>
          {entries.map((entry, i) => (
            <li key={entry.year} className="relative pb-20 pl-8 last:pb-0 sm:pl-12 lg:pb-28">
              <span
                aria-hidden
                className={cx(
                  "absolute -left-[7px] top-2 size-4 border-2 border-brand-600 transition-colors duration-500",
                  i <= active ? "bg-brand-600" : "bg-accent-50",
                )}
              />
              <p className="font-garamond-text text-5xl leading-none text-brand-600 lg:font-instrument lg:text-lg lg:font-semibold lg:leading-snug">
                {entry.year}
              </p>
              <h3 className="mt-3 font-instrument text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-3xl lg:mt-1">{entry.title}</h3>
              <p className="mt-3 max-w-[46ch] text-lg leading-relaxed text-ink-700">{entry.body}</p>
              {entry.visual && <div className="mt-7">{entry.visual}</div>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** One column of characters per digit. A digit that's the same in the next year stays where it is. */
function BigYear({ years, active }: { years: string[]; active: number }) {
  const longest = Math.max(...years.map((year) => year.length));
  return (
    <p className="flex font-garamond-text text-[clamp(9rem,17vw,16rem)] leading-[1.15] tracking-[-0.03em] text-brand-600 lining-nums tabular-nums">
      {Array.from({ length: longest }, (_, place) => {
        const column: string[] = [];
        const at = years.map((year) => {
          const character = year[place] ?? "";
          if (column.length === 0 || column[column.length - 1] !== character) column.push(character);
          return column.length - 1;
        });
        return (
          <span key={place} className="block h-[1.15em] overflow-hidden">
            <span
              style={{ transform: `translateY(${-at[active] * 1.15}em)`, transitionDelay: `${place * 60}ms` }}
              className="block transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:duration-0"
            >
              {column.map((character, i) => (
                <span key={i} className="block h-[1.15em]">
                  {character}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </p>
  );
}
