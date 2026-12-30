import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { V2Shell } from "@/components/v2/shell";
import { directory, directoryOpen, directoryReady } from "@/content/directory";
import { DirectoryBrowser } from "./directory-browser";

export const metadata: Metadata = {
  title: "Staff directory",
  description: "Find the Center’s executive staff, program managers and coordinators by school.",
  // Sample profiles must never reach search results.
  robots: directoryReady && directoryOpen ? undefined : { index: false, follow: false },
};

export default async function DirectoryPage({ searchParams }: PageProps<"/directory">) {
  // sccsc.org/directory stays "not found" until the real list is in and it's been opened (src/content/directory.ts).
  if (!(directoryReady && directoryOpen) && process.env.VERCEL_ENV === "production") notFound();

  const params = await searchParams;
  const param = (key: string) => (typeof params[key] === "string" ? params[key] : "");

  return (
    <V2Shell home="/">
      <div className="mx-auto w-full max-w-[90rem] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <h1 className="font-instrument text-[clamp(2.75rem,6vw,4.25rem)] font-medium leading-none tracking-[-0.04em]">Staff directory</h1>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-700">
          Choose a school to see the program manager there, and the coordinators for its district.
        </p>
        <DirectoryBrowser
          entries={directory}
          initial={{ q: param("q"), site: param("site"), district: param("district"), group: param("role") }}
        />
      </div>
    </V2Shell>
  );
}
