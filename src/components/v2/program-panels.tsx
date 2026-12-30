"use client";

import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { cx } from "@/components/ui";
import type { programPanels } from "@/content/v2-programs";

const TURN_MS = 3400;
const colors = { red: "bg-brand-600 text-white", blue: "bg-accent-600 text-white", yellow: "bg-sun-400 text-ink-900" };

/**
 * The programs page's three panels, side by side, taking turns opening wide. The first time someone points at one, taps
 * it or tabs to it, that one opens and the turns stop for good. Each links to its program further down.
 *
 * The photos never zoom: a panel is always narrower than its photo at this height, so widening only shows more of it.
 * On phones the panels are stacked, all open, and still.
 */
export function ProgramPanels({ panels }: { panels: typeof programPanels }) {
  const [open, setOpen] = useState(0);
  const [chosen, setChosen] = useState(false);
  const row = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (chosen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (row.current) observer.observe(row.current);
    const timer = setInterval(() => {
      if (visible && !document.hidden) setOpen((now) => (now + 1) % panels.length);
    }, TURN_MS);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [chosen, panels.length]);

  function choose(i: number) {
    setChosen(true);
    setOpen(i);
  }

  return (
    <ul ref={row} className="flex flex-col gap-6 lg:h-[34rem] lg:flex-row lg:gap-1.5">
      {panels.map((panel, i) => (
        <li
          key={panel.id}
          style={{ "--order": i } as CSSProperties}
          className={cx(
            "relative overflow-hidden motion-safe:animate-tile lg:min-w-0 lg:basis-0",
            "transition-[flex-grow] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:duration-0",
            open === i ? "lg:grow-[2.3]" : "lg:grow",
          )}
        >
          <a
            href={`#${panel.id}`}
            onPointerEnter={(event) => event.pointerType === "mouse" && choose(i)}
            onFocus={() => choose(i)}
            className="block focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white lg:absolute lg:inset-0 lg:flex lg:items-end"
          >
            <span className="relative block aspect-[3/2] bg-ink-100 lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src={panel.photo.src!}
                alt={panel.photo.alt}
                fill
                sizes="(min-width: 1024px) 60rem, 100vw"
                loading="eager"
                fetchPriority={i === 0 ? "high" : "auto"}
                className="object-cover"
                style={{ objectPosition: panel.photo.position }}
              />
            </span>
            <span className={cx("relative block p-5 lg:w-[17.5rem] lg:max-w-full lg:p-6", colors[panel.color])}>
              <span className="block font-medium">{panel.who}</span>
              <span className="mt-1 flex items-center justify-between gap-3 text-2xl font-medium leading-tight tracking-[-0.02em]">
                {panel.name}
                <ArrowDown className="size-5 shrink-0" />
              </span>
              <span
                className={cx(
                  "grid transition-[grid-template-rows,opacity] duration-700 ease-out",
                  open === i ? "lg:grid-rows-[1fr] lg:opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0",
                )}
              >
                <span className="overflow-hidden">
                  <span className="block pt-3 leading-relaxed">{panel.body}</span>
                </span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
