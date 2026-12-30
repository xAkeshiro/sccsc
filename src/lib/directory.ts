import type { DistrictId } from "@/content/site";

/** Who gets a profile. Everyone else on the staff list is left out by the importer. */
export const directoryGroups = [
  { id: "executive", label: "Executive staff" },
  { id: "program-manager", label: "Program managers" },
  { id: "coordinator", label: "Coordinators" },
] as const;

export type DirectoryGroup = (typeof directoryGroups)[number]["id"];

export type DirectorySite = {
  name: string;
  district: DistrictId | null;
  /** They work across the whole district, not at one school. */
  districtwide?: true;
};

/** Everything here is sent to the browser, so it holds only what's meant to be public. */
export type DirectoryEntry = {
  id: string;
  name: string;
  title: string;
  group: DirectoryGroup;
  sites: DirectorySite[];
  email: string | null;
  /** Path under public/, e.g. "/photos/staff/jane-doe.jpg". Kept when the list is re-imported. */
  photo?: string | null;
};

/** The profile group for a job title, or null when that role isn't in the directory. */
export function groupForTitle(title: string): DirectoryGroup | null {
  // Assistant program managers aren't in the directory, and an assistant to an executive isn't an executive.
  if (/\bassistant\b|\bsecretary\b/i.test(title)) return null;
  if (/\bprogram\s+manager\b/i.test(title)) return "program-manager";
  if (/\bcoordinator\b/i.test(title)) return "coordinator";
  if (/\b(chief|director|president|c[efo]o)\b/i.test(title)) return "executive";
  return null;
}

/** Lowercase, without accents, for matching what people type. */
export function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export type DirectoryFilters = { q: string; site: string; district: string; group: string };

/**
 * Who covers a whole district and helps any school in it. Shown under a school's own staff, so a family always finds
 * someone. Program managers who float between schools aren't a contact for any one of them.
 */
export function districtContacts(entries: DirectoryEntry[], district: DistrictId | null) {
  if (!district) return [];
  return entries.filter(
    (entry) => entry.group !== "program-manager" && entry.sites.some((s) => s.districtwide && s.district === district),
  );
}

export function filterDirectory(entries: DirectoryEntry[], { q, site, district, group }: DirectoryFilters) {
  const words = normalize(q).split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    if (group && entry.group !== group) return false;
    if (site && !entry.sites.some((s) => s.name === site)) return false;
    if (district && !entry.sites.some((s) => s.district === district)) return false;
    const text = normalize([entry.name, entry.title, ...entry.sites.map((s) => s.name)].join(" "));
    return words.every((word) => text.includes(word));
  });
}
