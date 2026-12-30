import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import { DistrictLogo } from "@/components/districts/district-logo";
import { cx } from "@/components/ui";
import { h2, Headline, rise, TextLink, wrap } from "@/components/v2/parts";
import { V2Photo } from "@/components/v2/photo";
import { ProgramPanels } from "@/components/v2/program-panels";
import { ScrollReveal } from "@/components/v2/scroll-reveal";
import { org } from "@/content/site";
import { v2Districts, v2Partners } from "@/content/v2";
import {
  aroundTheDay,
  experienceCorpsReport,
  experienceCorpsResults,
  internsPhoto,
  programHighlights,
  programPanels,
  tutorRequirements,
  youthWorkforce,
} from "@/content/v2-programs";
import { districtLogos } from "@/lib/district-logos";

export const metadata: Metadata = {
  title: "Programs (v2 design preview)",
  robots: { index: false, follow: false },
};

export default function ProgramsV2() {
  return (
    <>
      <section className={cx(wrap, "pb-1.5 pt-14 sm:pt-20")}>
        <div className="grid gap-x-12 gap-y-6 pb-12 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:pb-14">
          <Headline className="max-w-[10ch] text-[clamp(2.75rem,8.5vw,5rem)] lg:text-[clamp(3.5rem,6vw,5.6rem)]">A place for every age</Headline>
          <p
            style={{ "--at": "0.45s" } as CSSProperties}
            className="max-w-[46ch] text-lg leading-relaxed text-ink-700 motion-safe:animate-rise-in sm:text-xl"
          >
            We run three programs: one for students, one for teens starting their first job, and one for adults who want to help a child
            learn to read.
          </p>
        </div>
        <ProgramPanels panels={programPanels} />
      </section>
      <ExpandedLearning />
      <YouthWorkforce />
      <ExperienceCorps />
      <Highlights />
      <Help />
      <ScrollReveal />
    </>
  );
}

const button = "inline-flex items-center gap-2 px-7 py-4 text-lg font-semibold transition-colors";

function Who({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("mt-3 text-lg font-semibold", className)}>{children}</p>;
}

function ExpandedLearning() {
  return (
    <section id="expanded-learning" className={cx(wrap, "scroll-mt-20 py-20 lg:py-28")}>
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <div {...rise()}>
          <h2 className={h2}>Expanded Learning</h2>
          <Who className="text-brand-600">Grades TK-12</Who>
        </div>
        <p {...rise(1)} className="max-w-[52ch] text-lg leading-relaxed text-ink-700">
          Safe, engaging programs at the school your child already goes to, built with the principals and teachers there. What’s offered
          varies by school.
        </p>
      </div>

      {/* The hours around the school day. The day itself is left blank: it belongs to the teachers. */}
      <ol className="mt-12 grid gap-x-1.5 gap-y-10 md:grid-cols-[1fr_4.5rem_1.25fr_1fr] lg:mt-16">
        {aroundTheDay.map((part, i) => (
          <Fragment key={part.name}>
            <li className="flex flex-col">
              <V2Photo
                photo={part.photo}
                order={i}
                sizes="(min-width: 768px) 38vw, 100vw"
                className="aspect-[3/2] md:aspect-auto md:h-64 lg:h-80"
              />
              <div {...rise(i + 1)} className="mt-1.5 bg-brand-600 px-5 py-4 text-white">
                <h3 className="font-instrument text-xl font-medium tracking-[-0.01em]">{part.name}</h3>
              </div>
              <p {...rise(i + 2)} className="mt-4 max-w-[36ch] pr-4 leading-relaxed text-ink-700">
                {part.body}
              </p>
            </li>
            {i === 0 && (
              <li className="flex items-center justify-center border-2 border-dashed border-ink-300 px-3 py-4 text-ink-500 md:h-[calc(16rem+4rem)] lg:h-[calc(20rem+4rem)]">
                <span className="font-medium md:rotate-180 md:[writing-mode:vertical-rl]">The school day</span>
              </li>
            )}
          </Fragment>
        ))}
      </ol>

      <h3 {...rise()} className="mt-20 border-t-2 border-ink-900 pt-6 font-instrument text-2xl font-medium tracking-[-0.02em]">
        In four school districts
      </h3>
      <ul className="mt-9 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {v2Districts.map((d, i) => (
          <li key={d.id} className="flex flex-col">
            <div className="flex h-24 items-center">
              <DistrictLogo logo={districtLogos[d.id]} className="w-44" />
            </div>
            <div {...rise(i)} className="mt-5">
              <p className="flex items-baseline gap-2">
                <span data-count className="font-garamond-text text-4xl leading-none">
                  {d.facts[0].value}
                </span>
                <span className="text-ink-700">{d.facts[0].label}</span>
              </p>
              <Link
                href={`/directory?district=${d.id}`}
                className="mt-3 inline-block font-semibold text-brand-600 underline-offset-4 hover:underline"
              >
                Find {d.name} staff
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <div {...rise()} className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5">
        <Link href="/directory" className={cx(button, "bg-brand-600 text-white hover:bg-brand-700")}>
          Find your school <ArrowRight className="size-5" />
        </Link>
        <TextLink href="/programs/expanded-learning">More about each district</TextLink>
      </div>
    </section>
  );
}

function YouthWorkforce() {
  return (
    <section id="youth-workforce" className="scroll-mt-20 bg-accent-600 text-white">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
        <div className="relative">
          <V2Photo photo={internsPhoto} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5] sm:aspect-square lg:aspect-auto lg:h-full lg:min-h-[42rem]" />
          <div {...rise(4)} className="absolute bottom-0 left-0 flex size-36 flex-col justify-end bg-sun-400 p-4 text-ink-900 sm:size-48 sm:p-5">
            <p data-count className="font-garamond-text text-5xl leading-none tracking-tight sm:text-6xl">
              200+
            </p>
            <p className="mt-1 text-sm font-medium leading-snug sm:text-base">youth leaders since 2023</p>
          </div>
        </div>
        <div className="px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
          <div {...rise()}>
            <h2 className={h2}>Youth Workforce</h2>
            <Who className="text-accent-200">High school students</Who>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-white/85">
              A paid first job for high schoolers, with training that can lead to a place on our own team.
            </p>
          </div>
          <ul className="mt-9 border-t border-white/30">
            {youthWorkforce.map((item, i) => (
              <li key={item.name} {...rise(i)} className="border-b border-white/30 py-6">
                <h3 className="font-instrument text-xl font-medium tracking-[-0.01em] sm:text-2xl">{item.name}</h3>
                <p className="mt-2 max-w-[50ch] leading-relaxed text-white/85">{item.body}</p>
              </li>
            ))}
          </ul>
          <p {...rise()} className="mt-7 max-w-[50ch] leading-relaxed text-white/85">
            Interns also help run Twin Rivers events, such as Math Bowl, Chopped Challenge, Center Stage and Family Fun Day.
          </p>
          <div {...rise(1)} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/contact-us" className={cx(button, "bg-white text-accent-600 hover:bg-accent-50")}>
              Ask about joining <ArrowRight className="size-5" />
            </Link>
            <TextLink href="/programs/youth-workforce-program-sacramento" tone="white">
              More about the program
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}

const resultColors = ["bg-brand-600 text-white", "bg-ink-900 text-white", "bg-sun-400 text-ink-900", "bg-accent-600 text-white"];

function ExperienceCorps() {
  const logo = v2Partners.find((p) => p.name === "AARP Foundation Experience Corps")?.logo;
  return (
    <section id="experience-corps" className={cx(wrap, "scroll-mt-20 py-20 lg:py-28")}>
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2 lg:items-center">
        <div>
          {logo && (
            <div {...rise()}>
              <Image src={logo.src} alt="A proud program partner of AARP Foundation Experience Corps" width={logo.width} height={logo.height} sizes="280px" className="h-16 w-auto" />
            </div>
          )}
          <div {...rise(1)} className="mt-9">
            <h2 className={h2}>Experience Corps</h2>
            <Who className="text-brand-600">Volunteers 50 and older</Who>
            <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-ink-700">
              Trained volunteers tutor first through third graders, one on one or in small groups, so they become great readers by the end
              of third grade.
            </p>
          </div>
          <h3 {...rise()} className="mt-10 font-instrument text-xl font-medium tracking-[-0.01em]">
            To become a tutor
          </h3>
          <ul className="mt-4 space-y-3">
            {tutorRequirements.map((item, i) => (
              <li key={item} {...rise(i)} className="flex gap-3 leading-relaxed text-ink-700">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-brand-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <ul className="grid grid-cols-2 gap-1.5">
            {experienceCorpsResults.map((item, i) => (
              <li key={item.label} {...rise(i)} className={cx("flex aspect-square flex-col justify-end p-4 sm:p-6", resultColors[i])}>
                <p data-count className="font-garamond-text text-[clamp(2.5rem,5.2vw,5rem)] leading-none tracking-tight">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug sm:text-base">{item.label}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-ink-500">
            Our results for 2023-24.{" "}
            <a href={experienceCorpsReport} className="font-semibold text-brand-600 underline underline-offset-4">
              Read the report (PDF)
            </a>
          </p>
        </div>
      </div>
      <div {...rise()} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
        <Link href="/volunteer" className={cx(button, "bg-brand-600 text-white hover:bg-brand-700")}>
          Become a tutor <ArrowRight className="size-5" />
        </Link>
        <TextLink href="/experience-corps-sacramento-team">Meet the team</TextLink>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className="bg-accent-50">
      <div className={cx(wrap, "py-20 lg:py-28")}>
        <h2 {...rise()} className={h2}>
          See it in action
        </h2>
        <ul className="mt-12">
          {programHighlights.map((item, i) => (
            <li key={item.name} data-reveal="ruled" style={{ "--i": i } as CSSProperties} className="group relative grid gap-x-10 gap-y-2 py-8 lg:grid-cols-[1fr_1.6fr_auto] lg:items-baseline lg:py-10">
              <span aria-hidden data-rule className="absolute inset-x-0 top-0 h-0.5 origin-left bg-ink-900" />
              <div>
                <h3 className="font-instrument text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-3xl">
                  <Link href={item.href} className="decoration-brand-600 decoration-2 underline-offset-8 after:absolute after:inset-0 group-hover:underline">
                    {item.name}
                  </Link>
                </h3>
                <p className="mt-2 font-semibold text-brand-600">{item.where}</p>
              </div>
              <p className="max-w-[56ch] text-lg leading-relaxed text-ink-700">{item.body}</p>
              <ArrowRight aria-hidden className="hidden size-7 text-brand-600 transition-transform duration-300 group-hover:translate-x-2 lg:block" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Help() {
  return (
    <section className={cx(wrap, "py-20 lg:py-28")}>
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-end">
        <div {...rise()}>
          <h2 className={h2}>Not sure where to start?</h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-ink-700">
            Call us and we’ll point you to the right program. We’re here Monday to Friday, 9:00am to 5:30pm.
          </p>
        </div>
        <div {...rise(1)} className="flex flex-col items-start gap-6 lg:items-end">
          <a
            href={org.phoneHref}
            className="font-garamond-text text-[clamp(2.75rem,6vw,5rem)] leading-none tracking-tight text-brand-600 decoration-2 underline-offset-8 hover:underline"
          >
            {org.phone}
          </a>
          <TextLink href="/contact-us">Send us a message</TextLink>
        </div>
      </div>
    </section>
  );
}
