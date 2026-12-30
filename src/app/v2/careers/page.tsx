import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { cx } from "@/components/ui";
import { button, h2, Headline, rise, TextLink, wrap } from "@/components/v2/parts";
import { V2Photo } from "@/components/v2/photo";
import { ScrollReveal } from "@/components/v2/scroll-reveal";
import { Heart } from "@/components/v2/seal";
import { org } from "@/content/site";
import { applyUrl, type Photo, v2Values } from "@/content/v2";
import { careerPhotos, type CareerRole, careerRoles, teamLeaderDay } from "@/content/v2-careers";

export const metadata: Metadata = {
  title: "Careers (v2 design preview)",
  robots: { index: false, follow: false },
};

export default function CareersV2() {
  return (
    <>
      <Hero />
      <Roles />
      <Day />
      <Values />
      <Apply />
      <Others />
      <ScrollReveal />
    </>
  );
}

function Hero() {
  const [leader, manager, coordinator] = careerRoles;
  return (
    <section className="mx-auto grid max-w-[90rem] items-center overflow-x-clip lg:grid-cols-2">
      <div className="px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-10">
        <Headline className="text-[clamp(2.5rem,8.5vw,4.75rem)] lg:text-[clamp(3rem,4.9vw,4.7rem)]">
          {"Lead a classroom.\nLead a school.\nLead ten."}
        </Headline>
        <p
          style={{ "--at": "0.55s" } as CSSProperties}
          className="mt-7 max-w-[46ch] text-lg leading-relaxed text-ink-700 motion-safe:animate-rise-in sm:text-xl"
        >
          We run programs at 95+ schools across Sacramento, Elk Grove, Twin Rivers and Natomas. Join the people who keep students
          safe, engaged and inspired.
        </p>
        <div
          style={{ "--at": "0.75s" } as CSSProperties}
          className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 motion-safe:animate-rise-in"
        >
          <a href={applyUrl} className={cx(button, "bg-brand-600 text-white hover:bg-brand-700")}>
            See open positions <ArrowUpRight className="size-5" />
          </a>
          <TextLink href="#roles">Compare the roles</TextLink>
        </div>
      </div>

      {/* A staircase on the home page's three-by-three grid: each step up leads more. */}
      <div className="grid aspect-square grid-cols-3 grid-rows-3 gap-1.5 lg:my-1.5">
        <StepPhoto photo={careerPhotos.teamLeader} order={0} className="row-span-2" />
        <StepPhoto photo={careerPhotos.manager} order={1} className="col-start-2 row-start-1" />
        <Step role={leader} order={0} className="col-start-1 row-start-3 bg-sun-400 text-ink-900" />
        <Step role={manager} order={1} className="col-start-2 row-span-2 row-start-2 bg-accent-600 text-white" />
        <Step role={coordinator} order={2} className="col-start-3 row-span-3 row-start-1 bg-brand-600 text-white" mark />
      </div>
    </section>
  );
}

function StepPhoto({ photo, order, className }: { photo: Photo; order: number; className: string }) {
  return (
    <div style={{ "--order": order } as CSSProperties} className={cx("relative overflow-hidden bg-ink-100 motion-safe:animate-tile", className)}>
      <Image
        src={photo.src!}
        alt={photo.alt}
        fill
        sizes="(min-width: 1024px) 17vw, 33vw"
        loading="eager"
        fetchPriority="high"
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
    </div>
  );
}

function Step({ role, order, mark, className }: { role: CareerRole; order: number; mark?: boolean; className: string }) {
  return (
    <a
      href={`#${role.id}`}
      style={{ "--order": order } as CSSProperties}
      className={cx("group flex flex-col justify-between p-3 motion-safe:animate-step sm:p-5", className)}
    >
      {mark ? <Heart written className="w-full" /> : <span />}
      <span>
        {role.leads.before && <span className="mb-1 block text-xs leading-snug sm:text-base">{role.leads.before}</span>}
        <span className="block font-garamond-text text-[clamp(1.9rem,4.4vw,4.2rem)] leading-none tracking-tight">{role.leads.value}</span>
        <span className="mt-1 block text-xs leading-snug sm:text-base">{role.leads.label}</span>
        <span className="mt-2 block text-sm font-semibold leading-tight decoration-2 underline-offset-4 group-hover:underline sm:mt-3 sm:text-lg">
          {role.name}
        </span>
      </span>
    </a>
  );
}

const roleColors = ["bg-sun-400", "bg-accent-600", "bg-brand-600"];

function Roles() {
  return (
    <section id="roles" className={cx(wrap, "scroll-mt-20 py-20 lg:py-28")}>
      <h2 {...rise()} className={h2}>
        Find your role
      </h2>
      {/* The rows line up across the three roles, so they can be compared. */}
      <div className="mt-12 grid gap-x-10 gap-y-16 lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-y-0">
        {careerRoles.map((role, i) => (
          <article key={role.id} id={role.id} className="scroll-mt-28 lg:row-span-5 lg:grid lg:grid-rows-subgrid">
            <div data-reveal="ruled" style={{ "--i": i } as CSSProperties} className="relative pt-8">
              <span aria-hidden data-rule className={cx("absolute inset-x-0 top-0 h-2 origin-left", roleColors[i])} />
              <h3 className="font-instrument text-3xl font-medium leading-tight tracking-[-0.02em]">{role.name}</h3>
              <p className="mt-2 text-lg text-ink-700">{role.type}</p>
            </div>
            <p {...rise(i + 1)} className="mt-6">
              <span className="block font-garamond-text text-[2.75rem] leading-none tracking-tight">{role.pay.amount}</span>
              <span className="mt-1.5 block text-ink-700">{role.pay.per}</span>
            </p>
            <RoleList title="What you’ll do" items={role.does} order={i + 1} />
            <RoleList title="What you’ll need" items={role.needs} order={i + 1} />
            <div {...rise(i + 1)} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
              <a href={applyUrl} className={cx(button, "bg-brand-600 text-white hover:bg-brand-700")}>
                Apply <ArrowUpRight className="size-5" />
              </a>
              <TextLink href={role.href}>Full description</TextLink>
            </div>
          </article>
        ))}
      </div>
      <p {...rise()} className="mt-16 max-w-[70ch] border-t border-ink-100 pt-7 text-lg leading-relaxed text-ink-700">
        Every role also needs a valid TB clearance, a DOJ and FBI background check, and fluent spoken and written English.
      </p>
    </section>
  );
}

function RoleList({ title, items, order }: { title: string; items: string[]; order: number }) {
  return (
    <div {...rise(order)} className="mt-9">
      <h4 className="font-instrument text-lg font-semibold tracking-normal">{title}</h4>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-ink-700">
            <Check aria-hidden className="mt-1 size-4.5 shrink-0 text-brand-600" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Day() {
  return (
    <section className="bg-accent-50">
      <div className={cx(wrap, "grid items-center gap-x-16 gap-y-12 py-20 lg:grid-cols-[1.25fr_1fr] lg:py-28")}>
        <V2Photo photo={careerPhotos.circle} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[3/2]" />
        <div>
          <h2 {...rise()} className={h2}>
            An afternoon as a Team Leader
          </h2>
          <ul className="mt-8 border-t border-accent-200">
            {teamLeaderDay.map((item, i) => (
              <li key={item.name} {...rise(i)} className="border-b border-accent-200 py-5">
                <h3 className="font-instrument text-xl font-medium tracking-[-0.01em]">{item.name}</h3>
                <p className="mt-1 leading-relaxed text-ink-700">{item.body}</p>
              </li>
            ))}
          </ul>
          <p {...rise()} className="mt-6 leading-relaxed text-ink-700">
            And yes, a little cleanup before you head home.
          </p>
        </div>
      </div>
    </section>
  );
}

/** On the seal's red field with its white line, like the home page's story. */
function Values() {
  return (
    <section className="bg-brand-600 p-3 text-white sm:p-5">
      <div className="border border-white">
        <div className="mx-auto max-w-[84rem] px-6 py-16 sm:px-10 lg:py-24">
          <h2 {...rise()} className={h2}>
            What we stand for
          </h2>
          <dl className="mt-10 lg:mt-14">
            {v2Values.map((value, i) => (
              <div
                key={value.name}
                data-reveal="ruled"
                style={{ "--i": i } as CSSProperties}
                className="relative grid gap-x-10 gap-y-2 py-7 lg:grid-cols-2 lg:items-baseline"
              >
                <span aria-hidden data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-white/60" />
                <dt className="font-garamond-text text-5xl leading-none tracking-tight lg:text-7xl">{value.name}</dt>
                <dd className="max-w-[46ch] text-lg leading-relaxed">{value.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Apply() {
  return (
    <section className="bg-ink-900 text-white">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
        <div className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <h2 {...rise()} className={h2}>
            Ready to apply?
          </h2>
          <p {...rise(1)} className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-300">
            Pick a role and apply online. If you’d rather email us, send your résumé and a cover letter.
          </p>
          <div {...rise(2)} className="mt-9 flex flex-col items-start gap-8">
            <a href={applyUrl} className={cx(button, "bg-accent-200 text-ink-900 hover:bg-accent-50")}>
              See open positions <ArrowUpRight className="size-5" />
            </a>
            <a
              href={`mailto:${org.emails.careers}`}
              className="font-garamond-text text-[clamp(1.9rem,4vw,3.25rem)] leading-none tracking-tight decoration-2 underline-offset-8 hover:underline"
            >
              {org.emails.careers}
            </a>
            <p className="text-lg text-ink-300">
              Questions? Call{" "}
              <a href={org.phoneHref} className="font-semibold text-white underline underline-offset-4">
                {org.phone}
              </a>
            </p>
          </div>
        </div>
        <V2Photo photo={careerPhotos.team} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/2] lg:aspect-auto" />
      </div>
    </section>
  );
}

const otherWays = [
  {
    name: "Still in high school?",
    body: "Youth Workforce is a paid first job helping younger students, with coaching along the way.",
    href: "/v2/programs#youth-workforce",
    cta: "See Youth Workforce",
  },
  {
    name: "50 or older?",
    body: "Volunteer as a trained Experience Corps tutor, and help a child learn to read.",
    href: "/v2/programs#experience-corps",
    cta: "See Experience Corps",
  },
] as const;

function Others() {
  return (
    <section className={cx(wrap, "grid gap-12 py-20 lg:grid-cols-2 lg:gap-8 lg:py-28")}>
      {otherWays.map((way, i) => (
        <div key={way.name} {...rise(i)} className={i > 0 ? "border-t border-ink-100 pt-12 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0" : undefined}>
          <h2 className={h2}>{way.name}</h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-ink-700">{way.body}</p>
          <Link
            href={way.href}
            className={cx(button, "mt-8 border-2 border-brand-600 py-3.5 text-brand-600 hover:bg-brand-600 hover:text-white")}
          >
            {way.cta} <ArrowRight className="size-5" />
          </Link>
        </div>
      ))}
    </section>
  );
}
