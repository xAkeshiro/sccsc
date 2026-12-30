import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import { DistrictLogo } from "@/components/districts/district-logo";
import { cx } from "@/components/ui";
import { HeroMosaic } from "@/components/v2/hero-mosaic";
import { V2Photo } from "@/components/v2/photo";
import { ScrollReveal } from "@/components/v2/scroll-reveal";
import { Heart } from "@/components/v2/seal";
import { org } from "@/content/site";
import {
  applyUrl,
  type Photo,
  v2Districts,
  v2HeroFacts,
  v2HeroPhotos,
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
/** Marks something to rise into place when it's scrolled to, a beat after whatever has a lower order. */
const rise = (order = 0) => ({ "data-reveal": "up", style: { "--i": order } as CSSProperties });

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
      <ScrollReveal />
    </>
  );
}

const headline = "When the last bell rings, we’re already there.".split(" ");

function Hero() {
  return (
    <section className="mx-auto grid max-w-[90rem] items-center overflow-x-clip lg:grid-cols-2">
      <div className="px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-10">
        <h1 aria-label={headline.join(" ")} className="max-w-[12ch] font-instrument text-[clamp(2.75rem,8.5vw,5rem)] font-medium leading-none tracking-[-0.04em] lg:text-[clamp(3.5rem,5.4vw,5.1rem)]">
          {headline.map((word, i) => (
            <Fragment key={word}>
              {/* "bell" also rings once, after the words have landed. */}
              <span className={cx("inline-block", word === "bell" && "origin-top motion-safe:animate-ring")}>
                {/* Each word rises from behind its own edge, clipped a little outside it so tall and low letters show. */}
                <span className="inline-block [clip-path:inset(-0.15em_-0.08em)]">
                  <span style={{ "--order": i } as CSSProperties} className="inline-block motion-safe:animate-word">
                    {word}
                  </span>
                </span>
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <p style={{ "--at": "0.55s" } as CSSProperties} className="mt-7 max-w-[46ch] text-lg leading-relaxed text-ink-700 sm:text-xl motion-safe:animate-rise-in">
          The Center runs before-school, after-school and summer programs with four Sacramento-area school districts, and has served
          this region’s families since {org.founded}.
        </p>
        <div
          style={{ "--at": "0.75s" } as CSSProperties}
          className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 motion-safe:animate-rise-in"
        >
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 bg-brand-600 px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Explore programs <ArrowRight className="size-5" />
          </Link>
          <TextLink href="#careers">Work with us</TextLink>
        </div>
      </div>
      <HeroMosaic photos={v2HeroPhotos} facts={v2HeroFacts} />
    </section>
  );
}

function Districts() {
  return (
    <section id="districts" className={cx(wrap, "scroll-mt-20 py-20 lg:py-28")}>
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 {...rise()} className={cx(h2, "max-w-[20ch]")}>Four school districts, starting in 1998</h2>
        <p {...rise(1)} className="max-w-[52ch] text-lg leading-relaxed text-ink-700">
          We run programs on more than 90 campuses. Each partnership is built with the district’s own leaders, principals, teachers
          and families.
        </p>
      </div>
      <ol className="mt-12 border-t-2 border-ink-900 lg:mt-16">
        {v2Districts.map((d) => (
          <li
            key={d.id}
            className="grid gap-x-10 gap-y-5 border-b border-ink-100 py-9 md:grid-cols-[12rem_1fr] lg:grid-cols-[12rem_1fr_1.5fr_15rem] lg:py-11"
          >
            <DistrictLogo logo={districtLogos[d.id]} className="w-48 self-start md:w-full" />
            <div {...rise()}>
              <h3 className="font-instrument text-2xl font-medium leading-tight tracking-[-0.02em]">{d.name}</h3>
              <p className="mt-1.5 font-garamond-text text-2xl leading-none text-brand-600">Since {d.since === "2000s" ? "the 2000s" : d.since}</p>
            </div>
            <div {...rise(1)} className="md:col-start-2 lg:col-start-3">
              <p className="max-w-[56ch] leading-relaxed text-ink-700">{d.body}</p>
              <Link
                href={`/directory?district=${d.id}`}
                className="mt-3 inline-block font-semibold text-brand-600 underline-offset-4 hover:underline"
              >
                Find {d.name} staff
              </Link>
            </div>
            <dl {...rise(2)} className="flex gap-8 md:col-start-2 lg:col-start-4">
              {d.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-ink-500">{fact.label}</dt>
                  <dd data-count className="font-garamond-text text-4xl leading-none">{fact.value}</dd>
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
    <section id="partners" className="scroll-mt-20 bg-accent-50">
      <div className={cx(wrap, "grid gap-10 py-20 lg:grid-cols-[1fr_2fr] lg:gap-16")}>
        <div {...rise()}>
          <h2 className={h2}>Who we work with</h2>
          <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-ink-700">
            Alongside our districts, these partners put tutors, service members and funding behind the work.
          </p>
        </div>
        <ul className="grid gap-px bg-accent-200 p-px sm:grid-cols-2">
          {v2Partners.map((p, i) => (
            <li key={p.name} className="bg-accent-50 p-7">
              <div {...rise(i)}>
                {p.logo && (
                  <Image
                    src={p.logo.src}
                    alt=""
                    width={p.logo.width}
                    height={p.logo.height}
                    sizes="240px"
                    className="mb-6 h-14 w-auto"
                  />
                )}
                <h3 className="font-instrument text-xl font-medium leading-snug tracking-[-0.01em]">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-700">{p.body}</p>
              </div>
            </li>
          ))}
          <li className="flex flex-col items-start justify-between gap-6 bg-accent-600 p-7 text-white">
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
      <h2 {...rise()} className={cx(h2, "max-w-[18ch]")}>From a first book to a first paycheck</h2>
      <div className="mt-12 grid gap-x-8 gap-y-14 lg:mt-16 lg:grid-cols-[1.35fr_1fr]">
        <ProgramCard program={v2Programs.expandedLearning} photo={v2Photos.expandedLearning} large />
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-1">
          <ProgramCard program={v2Programs.youthWorkforce} photo={v2Photos.youthWorkforce} order={1} />
          <ProgramCard program={v2Programs.experienceCorps} photo={v2Photos.experienceCorps} order={1} />
        </div>
      </div>
    </section>
  );
}

function ProgramCard({
  program,
  photo,
  large,
  order,
}: {
  program: (typeof v2Programs)[keyof typeof v2Programs];
  photo: Photo;
  large?: boolean;
  order?: number;
}) {
  return (
    <article className="group relative flex flex-col">
      <V2Photo
        photo={photo}
        order={order}
        sizes={large ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"}
        className={large ? "aspect-[4/3] lg:aspect-auto lg:min-h-[30rem] lg:flex-1" : "aspect-[16/9]"}
      />
      <div {...rise(2)}>
        <h3 className={cx("mt-6 font-instrument font-medium leading-tight tracking-[-0.02em]", large ? "text-3xl lg:text-4xl" : "text-2xl")}>
          <Link
            href={program.href}
            className="decoration-brand-600 decoration-2 underline-offset-8 after:absolute after:inset-0 group-hover:underline"
          >
            {program.name}
          </Link>
        </h3>
        <p className="mt-3 font-semibold text-brand-600">{program.who}</p>
        <p className={cx("mt-2 max-w-[52ch] leading-relaxed text-ink-700", large && "text-lg")}>{program.body}</p>
      </div>
    </article>
  );
}

function Quote() {
  return (
    <section className={cx(wrap, "pb-20 lg:pb-28")}>
      <figure className="border-t-2 border-ink-900 pt-10 lg:grid lg:grid-cols-[1fr_3fr] lg:gap-8">
        <figcaption {...rise()} className="text-ink-700">
          <span className="block font-semibold text-ink-900">{v2Quote.who}</span>
          on our Experience Corps tutors
        </figcaption>
        <blockquote
          data-reveal="words"
          className="mt-6 max-w-[34ch] font-garamond-text text-3xl leading-tight sm:text-4xl lg:mt-0 lg:text-5xl"
        >
          {`“${v2Quote.text}”`.split(" ").map((word, i) => (
            <Fragment key={i}>
              <span data-word style={{ "--i": i } as CSSProperties}>
                {word}
              </span>{" "}
            </Fragment>
          ))}
        </blockquote>
      </figure>
    </section>
  );
}

/** The seal at full size: the same red field and white keyline as the logo's mark. */
function Story() {
  return (
    <section className="bg-brand-600 p-3 text-white sm:p-5">
      <div className="border border-white">
        <div className="mx-auto grid max-w-[84rem] items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-24">
          <Heart className="w-48 sm:w-64 lg:w-full lg:max-w-md" />
          <div>
            {/* In the logo's serif, unlike the other headings: this is the part about where the Center comes from. */}
            <h2 {...rise(2)} className="font-garamond-text text-[2.6rem] font-normal leading-[1.04] tracking-[-0.015em] sm:text-5xl lg:text-[4rem]">
              The mark in our logo is <span lang="zh">&#24515;</span>. It means heart.
            </h2>
            <p {...rise(4)} className="mt-7 max-w-[56ch] text-lg leading-relaxed">
              The Sacramento Chinese Community Service Center opened in {org.founded} to help newly arrived Chinese immigrants find their
              footing in a new country. What began as a small support network now serves students and families of every background
              across the region.
            </p>
            <div {...rise(6)}>
              <Link
                href="/about-us"
                className="mt-9 inline-flex items-center gap-2 bg-white px-7 py-4 text-lg font-semibold text-brand-700 transition-colors hover:bg-brand-50"
              >
                Read our story <ArrowRight className="size-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className={cx(wrap, "py-20 lg:py-28")}>
      <h2 {...rise()} className={h2}>
        What our students have been up to
      </h2>
      <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {v2Highlights.map((item, i) => (
          <li key={item.name} data-reveal="ruled" style={{ "--i": i } as CSSProperties} className="group relative pt-7">
            <span aria-hidden data-rule className="absolute inset-x-0 top-0 h-1 origin-left bg-brand-600" />
            <h3 className="font-instrument text-2xl font-medium leading-tight tracking-[-0.02em]">
              <Link
                href={item.href}
                className="decoration-brand-600 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
              >
                {item.name}
              </Link>
            </h3>
            <p className="mt-3 max-w-[40ch] leading-relaxed text-ink-700">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Careers() {
  return (
    <section id="careers" className="scroll-mt-20 bg-ink-900 text-white">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
        <V2Photo photo={v2Photos.careers} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-[38rem]" />
        <div className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
          <h2 {...rise()} className={h2}>
            Be the reason they stay after school
          </h2>
          <p {...rise(1)} className="mt-6 max-w-[48ch] text-lg leading-relaxed text-ink-300">
            Our team keeps students safe, engaged and inspired at campuses across Sacramento. Find a role near you.
          </p>
          <ul className="mt-9 border-t border-white/25">
            {v2Roles.map((role, i) => (
              <li key={role.name} {...rise(i)} className="border-b border-white/25">
                <Link href={role.href} className="group flex items-baseline justify-between gap-4 py-5">
                  <span className="text-xl font-medium decoration-accent-200 decoration-2 underline-offset-4 group-hover:underline sm:text-2xl">
                    {role.name}
                  </span>
                  <span className="shrink-0 text-ink-300">{role.type}</span>
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={applyUrl}
            className="mt-9 inline-flex items-center gap-2 bg-accent-200 px-7 py-4 text-lg font-semibold text-ink-900 transition-colors hover:bg-accent-50"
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
      <div {...rise()}>
        <h2 className={h2}>Give</h2>
        <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-ink-700">
          Your support helps us provide essential programs and uplift under-served communities.
        </p>
        <Link
          href="/donate"
          className="mt-8 inline-flex items-center gap-2 bg-brand-600 px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Donate <ArrowRight className="size-5" />
        </Link>
      </div>
      <div {...rise(1)} className="border-t border-ink-100 pt-12 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
        <h2 className={h2}>Volunteer</h2>
        <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-ink-700">
          If you’re 50 or older, four hours a week can help a child learn to read. We provide the training.
        </p>
        <Link
          href="/volunteer"
          className="mt-8 inline-flex items-center gap-2 border-2 border-brand-600 px-7 py-3.5 text-lg font-semibold text-brand-600 transition-colors hover:bg-brand-600 hover:text-white"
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
        dark ? "decoration-white" : "decoration-brand-600 hover:text-brand-600",
      )}
    >
      {children}
    </Link>
  );
}
