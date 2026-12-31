import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { cx } from "@/components/ui";
import { MessageForm } from "@/components/v2/message-form";
import { NiHao } from "@/components/v2/ni-hao";
import { button, h2, rise, wrap } from "@/components/v2/parts";
import { ScrollReveal } from "@/components/v2/scroll-reveal";
import { directory } from "@/content/directory";
import { org } from "@/content/site";
import { contactPhoto, type Greeting, greetings, map } from "@/content/v2-contact";
import { sitesByDistrict } from "@/lib/directory";

export const metadata: Metadata = {
  title: "Contact (v2 design preview)",
  robots: { index: false, follow: false },
};

export default function ContactV2() {
  return (
    <>
      <Hero />
      <Help />
      <Message />
      <Visit />
      <ScrollReveal />
    </>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-[90rem] items-center overflow-x-clip lg:grid-cols-[1fr_1.12fr]">
      <div className="px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-10">
        <h1 aria-label="Say hello" className="font-garamond-text text-[clamp(4rem,17vw,7rem)] leading-none tracking-[-0.025em] lg:text-[clamp(5rem,8vw,7.5rem)]">
          Say
          {/* The last word rolls through the other greetings and stops at "hello", the only one that takes up room. Lines this
              tall keep each word's tails in view, and the next word's out of it. */}
          <span className="-my-[0.13em] block h-[1.4em] overflow-y-clip leading-[1.4] text-brand-600">
            <span className="relative block motion-safe:animate-greetings">
              {greetings.map((greeting, i) => (
                <span
                  key={greeting.lang}
                  lang={greeting.lang}
                  style={{ top: `${(i - greetings.length + 1) * 1.4}em` }}
                  className={cx("block h-[1.4em] whitespace-nowrap", i < greetings.length - 1 && "absolute left-0")}
                >
                  <Word greeting={greeting} />
                </span>
              ))}
            </span>
          </span>
        </h1>
        <p style={{ "--at": "0.4s" } as CSSProperties} className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink-700 motion-safe:animate-rise-in sm:text-xl">
          Ask us about a program, a job or your child’s school. We’re here Monday to Friday, 9:00am to 5:30pm.
        </p>
        <div style={{ "--at": "0.6s" } as CSSProperties} className="mt-9 flex flex-wrap items-center gap-4 motion-safe:animate-rise-in">
          <a href={org.phoneHref} className={cx(button, "bg-brand-600 text-white hover:bg-brand-700")}>
            <Phone className="size-5" /> {org.phone}
          </a>
          <a href="#message" className={cx(button, "border-2 border-brand-600 py-3.5 text-brand-600 hover:bg-brand-600 hover:text-white")}>
            Write to us
          </a>
        </div>
      </div>

      {/* The photo keeps its own 3:2 shape. The greetings go under it on phones, and around its corner on wider screens. */}
      <div className="grid aspect-[3/4] grid-cols-3 grid-rows-4 gap-1.5 sm:aspect-[4/3] sm:grid-cols-4 sm:grid-rows-3 lg:my-1.5">
        <div className="relative col-span-3 row-span-2 overflow-hidden bg-ink-100 motion-safe:animate-tile">
          <Image
            src={contactPhoto.src!}
            alt={contactPhoto.alt}
            fill
            sizes="(min-width: 1440px) 560px, (min-width: 1024px) 40vw, (min-width: 640px) 75vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </div>
        {greetings.map((greeting, i) => (
          <p
            key={greeting.lang}
            style={{ "--i": i } as CSSProperties}
            className={cx("flex flex-col justify-between p-3 motion-safe:animate-greet sm:p-4", tileColors[i])}
          >
            <span className="text-xs font-medium sm:text-sm">{greeting.language}</span>
            <span
              lang={greeting.lang}
              className={cx(
                "whitespace-nowrap font-garamond-text leading-none tracking-tight first-letter:uppercase",
                greeting.word.length > 9 ? "text-[clamp(1.05rem,1.6vw,1.45rem)]" : "text-[clamp(1.55rem,2.5vw,2.25rem)]",
              )}
            >
              <Word greeting={greeting} />
            </span>
          </p>
        ))}
      </div>
    </section>
  );
}

const tileColors = [
  "bg-sun-400 text-ink-900",
  "bg-accent-600 text-white",
  "bg-brand-600 text-white",
  "bg-ink-900 text-white",
  "bg-accent-200 text-ink-900",
  "bg-sun-400 text-ink-900",
];

function Word({ greeting }: { greeting: Greeting }) {
  return greeting.lang === "zh" ? <NiHao /> : greeting.word;
}

/** Without the programs and offices that aren't in a district. */
const schools = sitesByDistrict(directory).filter((group) => group.id);

const others = [
  { name: "I’d like to work here", body: "Compare our roles and see who’s hiring.", href: "/v2/careers", email: org.emails.careers },
  { name: "I’d like to volunteer", body: "Adults 50 and older can tutor young readers.", href: "/volunteer", email: org.emails.volunteers },
  { name: "I’m from a school or organization", body: "Tell us what you have in mind.", href: "#message", email: org.emails.careers },
] as const;

function Help() {
  return (
    <section className={cx(wrap, "py-20 lg:py-28")}>
      <h2 {...rise()} className={h2}>
        How can we help?
      </h2>
      <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {/* A plain form, so it works before the page's scripts load: the directory reads the school from its address. */}
        <form {...rise()} action="/directory" className="flex flex-col justify-between gap-10 bg-accent-600 p-6 text-white sm:p-10">
          <div>
            <h3 className="font-instrument text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl">My child is in a program</h3>
            <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-white/85">
              Pick the school to see its Program Manager, and the coordinators for its district.
            </p>
          </div>
          <div>
            <label className="block font-semibold">
              School
              <select name="site" required defaultValue="" className="mt-2 block w-full bg-white px-4 py-4 text-lg font-normal text-ink-900 focus:outline-3 focus:outline-offset-2 focus:outline-sun-400">
                <option value="" disabled>
                  Choose a school
                </option>
                {schools.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.sites.map((site) => (
                      <option key={site.name}>{site.name}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <button className={cx(button, "mt-5 cursor-pointer bg-sun-400 text-ink-900 hover:bg-white")}>
              See who’s there <ArrowRight className="size-5" />
            </button>
          </div>
        </form>
        <ul className="border-t-2 border-ink-900">
          {others.map((other, i) => (
            <li key={other.name} {...rise(i)} className="border-b border-ink-100 py-8 last:border-0">
              <Link href={other.href} className="group flex items-start justify-between gap-6">
                <span>
                  <span className="block text-2xl font-medium leading-tight tracking-[-0.02em] decoration-brand-600 decoration-2 underline-offset-8 group-hover:underline sm:text-3xl">
                    {other.name}
                  </span>
                  <span className="mt-2.5 block text-lg leading-relaxed text-ink-700">{other.body}</span>
                </span>
                <ArrowRight aria-hidden className="mt-1 size-7 shrink-0 text-brand-600 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <a href={`mailto:${other.email}`} className="mt-2 inline-block font-semibold text-brand-600 underline-offset-4 hover:underline">
                {other.email}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Message() {
  return (
    <section id="message" className="scroll-mt-20 bg-accent-50">
      <div className={cx(wrap, "grid gap-x-16 gap-y-12 py-20 lg:grid-cols-[1fr_1.35fr] lg:py-28")}>
        <div {...rise()}>
          <h2 className={h2}>Send us a message</h2>
          <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-ink-700">
            Tell us what you need and we’ll get it to the right person. If it’s about your child today, please call.
          </p>
          <a
            href={org.phoneHref}
            className="mt-8 inline-block font-garamond-text text-[clamp(2.5rem,4.4vw,4rem)] leading-none tracking-tight text-brand-600 decoration-2 underline-offset-8 hover:underline"
          >
            {org.phone}
          </a>
        </div>
        <div {...rise(1)}>
          <MessageForm />
        </div>
      </div>
    </section>
  );
}

/** On the seal's red field with its white line, like the other pages. */
function Visit() {
  return (
    <section className="bg-brand-600 p-3 text-white sm:p-5">
      <div className="border border-white">
        <div className="mx-auto grid max-w-[84rem] items-stretch gap-x-16 gap-y-12 px-6 py-14 sm:px-10 lg:grid-cols-2 lg:py-20">
          <div {...rise()}>
            <h2 className={h2}>Come see us</h2>
            <address className="mt-8 font-garamond-text text-[clamp(2.1rem,3.9vw,3.5rem)] not-italic leading-[1.1] tracking-[-0.015em]">
              1760 Creekside Oaks Dr
              <br />
              Suite 200
              <br />
              Sacramento, CA 95833
            </address>
            <dl className="mt-9 max-w-md border-t border-white/40 sm:text-lg">
              {[
                ["Monday to Friday", "9:00am to 5:30pm"],
                ["Saturday and Sunday", "Closed"],
              ].map(([days, hours]) => (
                <div key={days} className="flex justify-between gap-4 whitespace-nowrap border-b border-white/40 py-3.5">
                  <dt>{days}</dt>
                  <dd className="font-semibold">{hours}</dd>
                </div>
              ))}
            </dl>
            <a href={map.link} className={cx(button, "mt-9 bg-white text-brand-700 hover:bg-brand-50")}>
              Get directions <ArrowUpRight className="size-5" />
            </a>
          </div>
          <iframe src={map.embed} title="Map to the Center’s office" loading="lazy" className="min-h-80 w-full bg-accent-50 lg:min-h-full" />
        </div>
      </div>
    </section>
  );
}
