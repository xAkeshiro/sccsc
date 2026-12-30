import type { DirectoryEntry } from "@/lib/directory";
import { districts } from "./site";
import staff from "./directory.json";

/**
 * Staff profiles for /directory. directory.json is written by `npm run directory:import` from the
 * Center's staff spreadsheet. Until that's been run, it holds only the five people already listed
 * on /experience-corps-sacramento-team.
 */
const entries = staff as DirectoryEntry[];

/** True once the spreadsheet is in: before that, nobody is listed at a district school. */
export const directoryReady = entries.some((entry) => entry.sites.some((site) => site.district));

/**
 * Whether the public site shows the directory. TODO(client): decide if it's for everyone or for staff only. This repo is
 * public, so committing the imported directory.json publishes it, whatever this says.
 */
export const directoryOpen: boolean = false;

/** Made-up people and schools, so the search can be tried on previews before the real list is in. */
const samples: DirectoryEntry[] = districts.flatMap((district, d) => {
  const sites = ["Elementary", "K-8", "Middle"].map((kind) => ({ name: `Sample ${kind} (${district.short})`, district: district.id }));
  const first = [
    ["Avery", "Jordan", "Riley", "Morgan"],
    ["Casey", "Quinn", "Rowan", "Skyler"],
    ["Emerson", "Finley", "Harper", "Reese"],
    ["Parker", "Sage", "Tatum", "Blake"],
  ][d];
  return first.map((name, i) => ({
    id: `sample-${district.id}-${i}`,
    name: `${name} Sample`,
    title: i === 0 ? "Program Manager" : "Program Coordinator",
    group: i === 0 ? ("program-manager" as const) : ("coordinator" as const),
    sites: i === 0 ? sites : [sites[i - 1]],
    email: null,
  }));
});

export const directory = directoryReady ? entries : [...entries, ...samples];
