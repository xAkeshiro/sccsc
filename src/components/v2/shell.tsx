import { EB_Garamond, Instrument_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { org } from "@/content/site";
import { V2MobileNav } from "./mobile-nav";

/** The two typefaces in the logo. */
const garamond = EB_Garamond({ variable: "--font-garamond", subsets: ["latin"] });
const instrument = Instrument_Sans({ variable: "--font-instrument-sans", subsets: ["latin"] });

function navFor(home: "/" | "/v2") {
  return [
    { href: home === "/v2" ? "/v2/programs" : "/programs", label: "Programs" },
    { href: home === "/v2" ? "/v2#districts" : "/programs/expanded-learning", label: "Districts" },
    { href: home === "/v2" ? "/v2/about" : "/about-us", label: "About" },
    { href: home === "/v2" ? "/v2/careers" : "/careers", label: "Careers" },
    { href: "/directory", label: "Staff directory" },
    { href: home === "/v2" ? "/v2/contact" : "/contact-us", label: "Contact" },
  ];
}

/** Header and footer for the v2 design. `home` is where the logo goes: "/" once v2 is the live home page. */
export function V2Shell({ home, children }: { home: "/" | "/v2"; children: ReactNode }) {
  const nav = navFor(home);
  return (
    <div className={`${garamond.variable} ${instrument.variable} flex min-h-dvh flex-col bg-white font-instrument text-ink-900`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-brand-600 focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-ink-100 bg-white">
        <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8 lg:px-12">
          <Link href={home} aria-label={`${org.shortName}, ${org.name}: home`} className="min-w-0">
            <Image src="/brand/sccsc-logo-2026.png" alt="" width={1200} height={318} sizes="220px" loading="eager" className="h-11 w-auto object-contain object-left sm:h-13" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-medium text-ink-900 decoration-brand-600 decoration-2 underline-offset-8 hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Link href="/donate" className="bg-brand-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-700">
              Donate
            </Link>
            <V2MobileNav items={nav} />
          </div>
        </div>
      </header>
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer className="bg-ink-900 text-white">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:px-12">
          <div>
            <Image
              src="/brand/sccsc-logo-2026-on-dark.png"
              alt={`${org.shortName}, ${org.name}`}
              width={1200}
              height={318}
              sizes="240px"
              className="h-14 w-auto"
            />
            <p className="mt-6 max-w-xs leading-relaxed text-ink-300">
              A nonprofit serving Sacramento’s students, families and communities since {org.founded}.
            </p>
          </div>
          <FooterColumn title="Visit">
            <a href="https://maps.app.goo.gl/NSrvfDCSUSQ9wuA7A" className="hover:underline">
              1760 Creekside Oaks Dr #200
              <br />
              Sacramento, CA 95833
            </a>
            <p>
              Monday to Friday
              <br />
              9:00am to 5:30pm
            </p>
          </FooterColumn>
          <FooterColumn title="Contact">
            <a href={org.phoneHref} className="hover:underline">
              {org.phone}
            </a>
            <a href={`mailto:${org.emails.careers}`} className="hover:underline">
              {org.emails.careers}
            </a>
            <a href={`mailto:${org.emails.volunteers}`} className="hover:underline">
              {org.emails.volunteers}
            </a>
          </FooterColumn>
          <FooterColumn title="Follow">
            <a href={org.social.facebook} className="hover:underline">
              Facebook
            </a>
            <a href="https://www.instagram.com/sacchinese/" className="hover:underline">
              Instagram
            </a>
            <a href={org.social.linkedin} className="hover:underline">
              LinkedIn
            </a>
          </FooterColumn>
        </div>
      </footer>
    </div>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-instrument text-xl font-medium">{title}</h2>
      <div className="mt-4 flex flex-col items-start gap-3 leading-relaxed text-ink-300">{children}</div>
    </div>
  );
}
