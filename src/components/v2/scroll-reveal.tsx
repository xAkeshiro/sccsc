"use client";

import { useEffect } from "react";

/**
 * Brings parts of the page in as they're scrolled to. Put it on the page once, then mark elements with:
 *
 *   data-reveal="up"      rises into place while fading in
 *   data-reveal="photo"   opens from the top, like the hero's tiles
 *   data-reveal="words"   its [data-word]s brighten one after another
 *   data-reveal="ruled"   its [data-rule] draws across, then the rest rises
 *   data-reveal="strokes" its paths are written one after another, in their --i order
 *   data-count            its number counts up from zero ("3,300+"); anything that isn't a number is left alone
 *
 * Set --i on an element to hold it back a beat behind its neighbors. The looks are in globals.css.
 *
 * Everything is on show until this has run, so the page is complete without JavaScript, and it does nothing for people
 * who ask for less motion. Only what's still below the screen is hidden, so nothing already in view ever blinks out.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames = new Set<number>();
    const finals = new Map<Element, string>();
    const waiting = [...document.querySelectorAll<HTMLElement | SVGElement>("[data-reveal], [data-count]")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );

    function countUp(element: Element, final: string) {
      const text = element.firstChild;
      const target = Number(final.replace(/\D/g, ""));
      const started = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - started) / 1400));
        const value = Math.round(target * (1 - (1 - progress) ** 3));
        if (text) text.nodeValue = progress < 1 ? final.replace(/[\d,]+/, value.toLocaleString("en-US")) : final;
        if (progress < 1) frames.add(requestAnimationFrame(step));
      };
      frames.add(requestAnimationFrame(step));
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          entry.target.setAttribute("data-reveal-state", "shown");
          const final = finals.get(entry.target);
          if (final) countUp(entry.target, final);
        }
      },
      // Reaching far above the screen, so a jump down the page (a menu link, the End key) also shows what it skips over.
      { rootMargin: "100000px 0px -12% 0px" },
    );

    for (const element of waiting) {
      const text = element.firstChild;
      if (element.hasAttribute("data-count") && text?.nodeValue && /\d/.test(text.nodeValue)) {
        finals.set(element, text.nodeValue);
        text.nodeValue = text.nodeValue.replace(/[\d,]+/, "0");
      }
      element.setAttribute("data-reveal-state", "waiting");
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      frames.forEach(cancelAnimationFrame);
      for (const element of waiting) element.removeAttribute("data-reveal-state");
      for (const [element, final] of finals) if (element.firstChild) element.firstChild.nodeValue = final;
    };
  }, []);

  return null;
}
