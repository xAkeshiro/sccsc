import type { DirectoryEntry } from "@/lib/directory";
import staff from "./directory.json";

/** Staff profiles for /directory. directory.json is written by `npm run directory:import` from the Center's staff spreadsheet. */
export const directory = staff as DirectoryEntry[];
