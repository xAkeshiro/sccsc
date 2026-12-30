import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { DistrictLogo } from "@/components/districts/district-logo";
import { cx } from "@/components/ui";
import { V2Photo } from "@/components/v2/photo";
import { Heart, Seal } from "@/components/v2/seal";
import { org } from "@/content/site";
import {
  applyUrl,
  type Photo,
  v2Districts,
  v2Highlights,
  v2Partners,
  v2Photos,
  v2Programs,
  v2Quote,
  v2Roles,
} from "@/content/v2";
import { districtLogos } from "@/lib/district-logos";

export const metadata: Metadata = {
  title: "Home (v2 design preview)",
  robots: { index: false, follow: false },
};

const wrap = "mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12";
const h2 = "font-instrument text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-5xl";

export default function HomeV2() {
  return (
    <>
      <Hero />
      <Districts />
      <Partners />
      <Programs />
      <Quote />
      <Story />
      <Highlights />
      <Careers />
      <Give />
    </>
  );
}

/** A mosaic of square tiles, like seals pressed side by side. The logo's mark is one of them. */
function Hero() {
  return (
    <section className="mx-auto grid max-w-[90rem] items-center lg:grid-cols-2">
      <div className="px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-10">
        <h1 className="max-w-[12ch] font-instrument text-[clamp(2.75rem,8.5vw,5rem)] font-medium leading-none tracking-[-0.04em] lg:text-[clamp(3.5rem,5.4vw,5.1rem)]">
          When the last bell rings, we’re already there.
        </h1>
        <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-charcoal-soft sm:text-xl">
          The Center runs before-school, after-school and summer programs with four Sacramento-area school districts, and has served
          this region’s families since {org.founded}.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 bg-accent-600 px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-accent-700"
          >
            Explore programs <ArrowRight className="size-5" />
          </Link>
          <TextLink href="#careers">Work with us</TextLink>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 lg:py-1.5">
        <V2Photo
          photo={v2Photos.heroLarge}
          eager
          sizes="(min-width: 1024px) 33vw, 67vw"
          className="col-span-2 row-span-2 aspect-square h-full w-full"
        />
        <Seal className="aspect-square w-full motion-safe:animate-stamp" />
        <V2Photo photo={v2Photos.heroTop} eager sizes="(min-width: 1024px) 17vw, 33vw" className="aspect-square" />
        <V2Photo photo={v2Photos.heroLeft} eager sizes="(min-width: 1024px) 17vw, 33vw" className="aspect-square" />
        <div className="flex aspect-square flex-col justify-end bg-sun-400 p-3 sm:p-5">
          <p className="font-garamond-text text-[clamp(1.85rem,4vw,3.9rem)] leading-none tracking-tight">13,000+</p>
          <p className="mt-1 text-xs font-medium leading-snug sm:text-base">students every school day</p>
        </div>
        <V2Photo photo={v2Photos.heroRight} eager sizes="(min-width: 1024px) 17vw, 33vw" className="aspect-square" />
      </div>
    </section>
  );
}

function Districts() {
  return (
    <section id="districts" className={cx(wrap, "scroll-mt-20 py-20 lg:py-28")}>
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 className={cx(h2, "max-w-[20ch]")}>Four school districts, starting in 1998</h2>
        <p className="max-w-[52ch] text-lg leading-relaxed text-charcoal-soft">
          We run programs on more than 90 campuses. Each partnership is built with the district’s own leaders, principals, teachers
          and families.
        </p>
      </div>
      <ol className="mt-12 border-t-2 border-charcoal lg:mt-16">
        {v2Districts.map((d) => (
          <li
            key={d.id}
            className="grid gap-x-10 gap-y-5 border-b border-ink-100 py-9 md:grid-cols-[12rem_1fr] lg:grid-cols-[12rem_1fr_1.5fr_15rem] lg:py-11"
          >
            <DistrictLogo logo={districtLogos[d.id]} className="w-48 self-start md:w-full" />
            <div>
              <h3 className="font-instrument text-2xl font-medium leading-tight tracking-[-0.02em]">{d.name}</h3>
              <p className="mt-1.5 font-garamond-text text-2xl leading-none text-accent-600">Since {d.since === "2000s" ? "the 2000s" : d.since}</p>
            </div>
            <div className="md:col-start-2 lg:col-start-3">
              <p className="max-w-[56ch] leading-relaxed text-charcoal-soft">{d.body}</p>
              <Link
                href={`/directory?district=${d.id}`}
                className="mt-3 inline-block font-semibold text-accent-600 underline-offset-4 hover:underline"
              >
                Find {d.name} staff
              </Link>
            </div>
            <dl className="flex gap-8 md:col-start-2 lg:col-start-4">
              {d.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-charcoal-soft">{fact.label}</dt>
                  <dd className="font-garamond-text text-4xl leading-none">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Partners() {
  return (
    <section id="partners" className="scroll-mt-20 bg-sun-100">
      <div className={cx(wrap, "grid gap-10 py-20 lg:grid-cols-[1fr_2fr] lg:gap-16")}>
        <div>
          <h2 className={h2}>Who we work with</h2>
          <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-charcoal-soft">
            Alongside our districts, these partners put tutors, service members and funding behind the work.
          </p>
        </div>
        <ul className="grid gap-px bg-sun-400 p-px sm:grid-cols-2">
          {v2Partners.map((p) => (
            <li key={p.name} className="bg-sun-100 p-7">
              <h3 className="font-instrument text-xl font-medium leading-snug tracking-[-0.01em]">{p.name}</h3>
              <p className="mt-3 leading-relaxed text-charcoal-soft">{p.body}</p>
            </li>
          ))}
          <li className="flex flex-col items-start justify-between gap-6 bg-sun-400 p-7">
            <h3 className="font-instrument text-xl font-medium leading-snug tracking-[-0.01em]">Your school or organization</h3>
            <TextLink href="/contact-us" dark>
              Talk to us about partnering
            </TextLink>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section className={cx(wrap, "py-20 lg:py-28")}>
      <h2 className={cx(h2, "max-w-[18ch]")}>From a first book to a first paycheck</h2>
      <div className="mt-12 grid gap-x-8 gap-y-14 lg:mt-16 lg:grid-cols-[1.35fr_1fr]">
        <ProgramCard program={v2Programs.expandedLearning} photo={v2Photos.expandedLearning} large />
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-1">
          <ProgramCard program={v2Programs.youthWorkforce} photo={v2Photos.youthWorkforce} />
          <ProgramCard program={v2Programs.experienceCorps} photo={v2Photos.experienceCorps} />
        </div>
      </div>
    </section>
  );
}

function ProgramCard({
  program,
  photo,
  large,
}: {
  program: (typeof v2Programs)[keyof typeof v2Programs];
  photo: Photo;
  large?: boolean;
}) {
  return (
    <article className="group relative flex flex-col">
      <V2Photo
        photo={photo}
        sizes={large ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"}
        className={large ? "aspect-[4/3] lg:aspect-auto lg:min-h-[30rem] lg:flex-1" : "aspect-[16/9]"}
      />
      <h3 className={cx("mt-6 font-instrument font-medium leading-tight tracking-[-0.02em]", large ? "text-3xl lg:text-4xl" : "text-2xl")}>
        <Link
          href={program.href}
          className="decoration-accent-600 decoration-2 underline-offset-8 after:absolute after:inset-0 group-hover:underline"
        >
          {program.name}
        </Link>
      </h3>
      <p className="mt-3 font-semibold text-accent-600">{program.who}</p>
      <p className={cx("mt-2 max-w-[52ch] leading-relaxed text-charcoal-soft", large && "text-lg")}>{program.body}</p>
    </article>
  );
}

function Quote() {
  return (
    <section className={cx(wrap, "pb-20 lg:pb-28")}>
      <figure className="border-t-2 border-charcoal pt-10 lg:grid lg:grid-cols-[1fr_3fr] lg:gap-8">
        <figcaption className="text-charcoal-soft">
          <span className="block font-semibold text-charcoal">{v2Quote.who}</span>
          on our Experience Corps tutors
        </figcaption>
        <blockquote className="mt-6 max-w-[34ch] font-garamond-text text-3xl leading-tight sm:text-4xl lg:mt-0 lg:text-5xl">
          &ldquo;{v2Quote.text}&rdquo;
        </blockquote>
      </figure>
    </section>
  );
}

/** The seal at full size: a solid field with a white keyline, like the logo's mark. */
function Story() {
  return (
    <section className="bg-accent-600 p-3 text-white sm:p-5">
      <div className="border border-white">
        <div className="mx-auto grid max-w-[84rem] items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-24">
          <Heart className="w-48 sm:w-64 lg:w-full lg:max-w-md" />
          <div>
            <h2 className={h2}>
              The mark in our logo is <span lang="zh">&#24515;</span>. It means heart.
            </h2>
            <p className="mt-7 max-w-[56ch] text-lg leading-relaxed">
              The Sacramento Chinese Community Service Center opened in {org.founded} to help newly arrived Chinese immigrants find their
              footing in a new country. What began as a small support network now serves students and families of every background
              across the region.
            </p>
            <Link
              href="/about-us"
              className="mt-9 inline-flex items-center gap-2 bg-white px-7 py-4 text-lg font-semibold text-accent-700 transition-colors hover:bg-accent-50"
            >
              Read our story <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className={cx(wrap, "py-20 lg:py-28")}>
      <h2 className={h2}>What our students have been up to</h2>
      <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {v2Highlights.map((item) => (
          <li key={item.name} className="group relative border-t-4 border-accent-600 pt-6">
            <h3 className="font-instrument text-2xl font-medium leading-tight tracking-[-0.02em]">
              <Link
                href={item.href}
                className="decoration-accent-600 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
              >
                {item.name}
              </Link>
            </h3>
            <p className="mt-3 max-w-[40ch] leading-relaxed text-charcoal-soft">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Careers() {
  return (
    <section id="careers" className="scroll-mt-20 bg-charcoal text-white">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
        <V2Photo photo={v2Photos.careers} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-[38rem]" />
        <div className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
          <h2 className={h2}>Be the reason they stay after school</h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/75">
            Our team keeps students safe, engaged and inspired at campuses across Sacramento. Find a role near you.
          </p>
          <ul className="mt-9 border-t border-white/25">
            {v2Roles.map((role) => (
              <li key={role.name} className="border-b border-white/25">
                <Link href={role.href} className="group flex items-baseline justify-between gap-4 py-5">
                  <span className="text-xl font-medium decoration-sun-400 decoration-2 underline-offset-4 group-hover:underline sm:text-2xl">
                    {role.name}
                  </span>
                  <span className="shrink-0 text-white/75">{role.type}</span>
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={applyUrl}
            className="mt-9 inline-flex items-center gap-2 bg-sun-400 px-7 py-4 text-lg font-semibold text-charcoal transition-colors hover:bg-sun-300"
          >
            See open positions <ArrowUpRight className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Give() {
  return (
    <section className={cx(wrap, "grid gap-12 py-20 lg:grid-cols-2 lg:gap-8 lg:py-28")}>
      <div>
        <h2 className={h2}>Give</h2>
        <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-charcoal-soft">
          Your support helps us provide essential programs and uplift under-served communities.
        </p>
        <Link
          href="/donate"
          className="mt-8 inline-flex items-center gap-2 bg-accent-600 px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-accent-700"
        >
          Donate <ArrowRight className="size-5" />
        </Link>
      </div>
      <div className="border-t border-ink-100 pt-12 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
        <h2 className={h2}>Volunteer</h2>
        <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-charcoal-soft">
          If you’re 50 or older, four hours a week can help a child learn to read. We provide the training.
        </p>
        <Link
          href="/volunteer"
          className="mt-8 inline-flex items-center gap-2 border-2 border-accent-600 px-7 py-3.5 text-lg font-semibold text-accent-600 transition-colors hover:bg-accent-600 hover:text-white"
        >
          Become a tutor <ArrowRight className="size-5" />
        </Link>
      </div>
    </section>
  );
}

function TextLink({ href, dark, children }: { href: string; dark?: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={cx(
        "text-lg font-semibold underline decoration-2 underline-offset-8 transition-colors",
        dark ? "decoration-charcoal" : "decoration-accent-600 hover:text-accent-600",
      )}
    >
      {children}
    </Link>
  );
}
