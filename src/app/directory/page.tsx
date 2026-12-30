import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { V2Shell } from "@/components/v2/shell";
import { directory, directoryReady } from "@/content/directory";
import { DirectoryBrowser } from "./directory-browser";

export const metadata: Metadata = {
  title: "Staff directory",
  description: "Find the Center’s executive staff, program managers and coordinators by school.",
  // Sample profiles must never reach search results.
  robots: directoryReady ? undefined : { index: false, follow: false },
};

export default async function DirectoryPage({ searchParams }: PageProps<"/directory">) {
  // Keep sample profiles off the public site: sccsc.org/directory opens once the real list is imported.
  if (!directoryReady && process.env.VERCEL_ENV === "production") notFound();

  const params = await searchParams;
  const param = (key: string) => (typeof params[key] === "string" ? params[key] : "");

  return (
    <V2Shell
      home="/"
      banner={
        directoryReady ? null : (
          <p className="bg-sun-400 px-4 py-2 text-center text-sm font-medium text-ink-900">
            Preview. Anyone with the last name “Sample” is made up, and so are their schools.
          </p>
        )
      }
    >
      <div className="mx-auto w-full max-w-[90rem] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <h1 className="font-seal text-5xl font-medium leading-none tracking-[-0.02em] sm:text-6xl lg:text-7xl">Staff directory</h1>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-700">
          Choose a school to see the coordinator and program manager who run the program there.
        </p>
        <DirectoryBrowser
          entries={directory}
          initial={{ q: param("q"), site: param("site"), district: param("district"), group: param("role") }}
        />
      </div>
    </V2Shell>
  );
}
