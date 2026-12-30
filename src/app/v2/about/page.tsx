import { ArrowDown, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import { DistrictLogo } from "@/components/districts/district-logo";
import { cx } from "@/components/ui";
import { button, h2, Headline, rise, TextLink, wrap } from "@/components/v2/parts";
import { V2Photo } from "@/components/v2/photo";
import { ScrollReveal } from "@/components/v2/scroll-reveal";
import { Heart, Seal } from "@/components/v2/seal";
import { Timeline } from "@/components/v2/timeline";
import { directory } from "@/content/directory";
import { org } from "@/content/site";
import { v2HeroFacts, v2Partners, v2Values } from "@/content/v2";
import { aboutPhotos, type Milestone, milestones, mission, today } from "@/content/v2-about";
import { initials } from "@/lib/directory";
import { districtLogos } from "@/lib/district-logos";

export const metadata: Metadata = {
  title: "About (v2 design preview)",
  robots: { index: false, follow: false },
};

/** Rebuilt daily, so the timeline's last year is always this one. */
export const revalidate = 86400;

export default function AboutV2() {
  return (
    <>
      <Hero />
      <Mission />
      <Story />
      <Values />
      <Leadership />
      <Join />
      <ScrollReveal />
    </>
  );
}

/** The seal, filling the screen. */
function Hero() {
  return (
    <section className="bg-brand-600 p-3 text-white sm:p-5">
      <div className="border border-white">
        <div className="mx-auto grid max-w-[84rem] items-center gap-x-16 gap-y-12 px-6 py-14 sm:px-10 sm:py-20 lg:min-h-[calc(100svh-10rem)] lg:grid-cols-[1.15fr_1fr] lg:py-16">
          <div>
            <Headline serif className="text-[clamp(4rem,15vw,7rem)] lg:text-[clamp(5.5rem,9.5vw,9rem)]">
              {`Heart,\nsince ${org.founded}`}
            </Headline>
            <p style={{ "--at": "0.5s" } as CSSProperties} className="mt-8 max-w-[46ch] text-lg leading-relaxed motion-safe:animate-rise-in sm:text-xl">
              The {org.name} began as a small support network for newly arrived Chinese immigrants. Today we serve students and families of
              every background, at 95+ schools.
            </p>
            <a
              href="#story"
              style={{ "--at": "0.7s" } as CSSProperties}
              className={cx(button, "mt-9 bg-white text-brand-700 hover:bg-brand-50 motion-safe:animate-rise-in")}
            >
              See how we grew <ArrowDown className="size-5" />
            </a>
          </div>
          <Heart written className="order-first w-44 sm:w-60 lg:order-none lg:w-full" />
        </div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className={cx(wrap, "py-20 lg:py-28")}>
      <h2 {...rise()} className="font-instrument text-xl font-semibold tracking-normal text-brand-600">
        Our mission
      </h2>
      <p data-reveal="words" className="mt-6 max-w-[30ch] font-garamond-text text-[2.1rem] leading-[1.15] tracking-[-0.015em] sm:text-5xl lg:text-6xl">
        {mission.split(" ").map((word, i) => (
          <Fragment key={i}>
            <span data-word style={{ "--i": i } as CSSProperties}>
              {word}
            </span>{" "}
          </Fragment>
        ))}
      </p>
      <div className="mt-16 grid gap-x-1.5 gap-y-10 lg:mt-20 lg:grid-cols-[1fr_1.9fr]">
        <V2Photo photo={aboutPhotos.walk} sizes="(min-width: 1024px) 32vw, 100vw" className="aspect-[4/5] lg:aspect-auto" />
        <div>
          <V2Photo photo={aboutPhotos.family} order={1} sizes="(min-width: 1024px) 62vw, 100vw" className="aspect-[3/2]" />
          <p {...rise(1)} className="mt-8 max-w-[56ch] text-lg leading-relaxed text-ink-700 lg:pl-10">
            We do it through quality educational, vocational, human services and health programs. In our expanded learning programs, that means
            opportunities that are led by young people, involve their families, and add to what they learn during the school day.
          </p>
        </div>
      </div>
    </section>
  );
}

function Story() {
  const year = String(new Date().getFullYear());
  return (
    <section id="story" className="scroll-mt-20 bg-accent-50">
      <div className={cx(wrap, "py-20 lg:py-28")}>
        <h2 {...rise()} className={cx(h2, "mb-14 lg:mb-20")}>
          How we grew
        </h2>
        <Timeline
          entries={[...milestones, { year, ...today, show: "today" as const }].map((entry) => ({
            year: entry.year,
            title: entry.title,
            body: entry.body,
            visual: <Visual show={entry.show} />,
          }))}
        />
      </div>
    </section>
  );
}

const factColors = ["bg-sun-400 text-ink-900", "bg-accent-600 text-white", "bg-brand-600 text-white"];

function Visual({ show }: { show: Milestone["show"] }): ReactNode {
  if (!show) return null;
  if (show === "seal") return <Seal className="w-28 sm:w-36" />;
  if (show === "aarp") {
    const logo = v2Partners.find((p) => p.name === "AARP Foundation Experience Corps")?.logo;
    return logo ? <Image src={logo.src} alt="" width={logo.width} height={logo.height} sizes="280px" className="h-16 w-auto" /> : null;
  }
  if (show === "youth" || show === "today") {
    const facts = show === "youth" ? v2HeroFacts.slice(4) : v2HeroFacts.slice(0, 3);
    return (
      <ul className="grid max-w-xl grid-cols-3 gap-1.5">
        {facts.map((fact, i) => (
          <li key={fact.value} {...rise(i)} className={cx("flex aspect-square flex-col justify-end p-3 sm:p-4", factColors[i])}>
            <p data-count className="font-garamond-text text-[clamp(1.45rem,5.4vw,2.7rem)] leading-none tracking-tight">
              {fact.value}
            </p>
            <p className="mt-1 text-xs font-medium leading-snug sm:text-sm">{fact.label}</p>
          </li>
        ))}
      </ul>
    );
  }
  return <DistrictLogo logo={districtLogos[show]} className="w-52" />;
}

const valueColors = [
  "bg-brand-600 text-white",
  "bg-sun-400 text-ink-900",
  "bg-ink-900 text-white",
  "bg-accent-600 text-white",
  "bg-accent-50 text-ink-900",
];

function Values() {
  return (
    <section className={cx(wrap, "py-20 lg:py-28")}>
      <h2 {...rise()} className={h2}>
        What we stand for
      </h2>
      <dl className="mt-12 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-5">
        {v2Values.map((value, i) => (
          <div
            key={value.name}
            {...rise(i)}
            className={cx("flex min-h-44 flex-col justify-between gap-8 p-5 sm:last:col-span-2 lg:min-h-[22rem] lg:last:col-span-1", valueColors[i])}
          >
            <dt className="font-garamond-text text-4xl leading-none tracking-tight">{value.name}</dt>
            <dd className="leading-relaxed">{value.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Leadership() {
  const leaders = directory.filter((entry) => entry.group === "executive");
  return (
    <section className={cx(wrap, "pb-20 lg:pb-28")}>
      <div className="border-t-2 border-ink-900 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 {...rise()} className={h2}>
            Our leadership
          </h2>
          <TextLink href="/directory">See the full staff directory</TextLink>
        </div>
        <ul className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((leader, i) => (
            <li key={leader.id} {...rise(i % 4)} className="flex items-center gap-4">
              {leader.photo ? (
                <Image src={leader.photo} alt="" width={160} height={160} className="size-20 shrink-0 object-cover" />
              ) : (
                <span aria-hidden className="size-20 shrink-0 bg-brand-600 p-1.5 text-white">
                  <span className="grid size-full place-items-center border border-white/80 font-garamond-text text-3xl leading-none">
                    {initials(leader.name)}
                  </span>
                </span>
              )}
              <div>
                <h3 className="font-instrument text-xl font-medium leading-tight tracking-[-0.01em]">{leader.name}</h3>
                <p className="mt-1 text-ink-700">{leader.title}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const ways = [
  { name: "Find a program", href: "/v2/programs", color: "bg-brand-600 text-white" },
  { name: "Join our team", href: "/v2/careers", color: "bg-accent-600 text-white" },
  { name: "Volunteer", href: "/volunteer", color: "bg-ink-900 text-white" },
  { name: "Give", href: "/donate", color: "bg-sun-400 text-ink-900" },
] as const;

function Join() {
  return (
    <section className={cx(wrap, "pb-20 lg:pb-28")}>
      <h2 {...rise()} className={h2}>
        Be part of what’s next
      </h2>
      {/* A 3:2 photo beside a square of squares: the same height at any width. */}
      <div className="mt-12 grid gap-1.5 lg:grid-cols-[3fr_2fr]">
        <V2Photo photo={aboutPhotos.volunteers} sizes="(min-width: 1024px) 60vw, 100vw" className="aspect-[3/2] lg:aspect-auto" />
        <ul className="grid grid-cols-2 gap-1.5">
          {ways.map((way, i) => (
            <li key={way.name} {...rise(i)} className="aspect-square">
              <Link href={way.href} className={cx("group flex size-full flex-col justify-between p-4 sm:p-6", way.color)}>
                <ArrowRight aria-hidden className="size-7 self-end transition-transform duration-300 group-hover:translate-x-1.5 sm:size-9" />
                <span className="text-xl font-medium leading-tight tracking-[-0.02em] sm:text-3xl">{way.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
