import { type DistrictId, districts } from "@/content/site";

/** Who gets a profile, in the order the page lists them. Everyone else on the staff list is left out by the importer. */
export const directoryGroups = [
  { id: "executive", label: "Executive staff" },
  { id: "administration", label: "Administration" },
  { id: "coordinator", label: "Coordinators" },
  { id: "program-manager", label: "Program managers" },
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
  // Before the executives, so that an executive assistant isn't taken for one.
  if (/\b(executive|administrative)\s+assistant\b/i.test(title)) return "administration";
  // Assistant program managers aren't in the directory.
  if (/\bassistant\b|\bsecretary\b/i.test(title)) return null;
  if (/\bprogram\s+manager\b/i.test(title)) return "program-manager";
  if (/\bcoordinator\b/i.test(title)) return "coordinator";
  if (/\b(chief|director|president|c[efo]o)\b/i.test(title)) return "executive";
  // Someone whose title is only "Administration" is left out until the spreadsheet says what they do.
  if (/\bfiscal\b.*\bmanager\b|\breceptionist\b|\brecruitment\s+specialist\b/i.test(title)) return "administration";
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

/** Every site someone is assigned to, grouped by district for a menu. The sites in no district come last. */
export function sitesByDistrict(entries: DirectoryEntry[]) {
  const sites = new Map(
    entries.flatMap((entry) => entry.sites.filter((site) => !site.districtwide).map((site) => [site.name, site] as const)),
  );
  const sorted = [...sites.values()].sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));
  return [...districts.map((d) => ({ id: d.id as string | null, label: d.name })), { id: null, label: "Other programs and offices" }]
    .map((group) => ({ ...group, sites: sorted.filter((site) => site.district === group.id) }))
    .filter((group) => group.sites.length > 0);
}

export type DirectoryFilters = { q: string; site: string; district: string; group: string };

/**
 * Whether someone is a contact for a school: they work there, or they're a director or coordinator for its whole
 * district. Program managers who float between schools, and a district's office staff, aren't a contact for any one school.
 */
function servesSite(entry: DirectoryEntry, site: string, district: DistrictId | null) {
  const leads = entry.group === "executive" || entry.group === "coordinator";
  return entry.sites.some((s) => s.name === site || (leads && s.districtwide && district && s.district === district));
}

export function filterDirectory(entries: DirectoryEntry[], { q, site, district, group }: DirectoryFilters) {
  const words = normalize(q).split(/\s+/).filter(Boolean);
  const siteDistrict = entries.flatMap((entry) => entry.sites).find((s) => s.name === site)?.district ?? null;
  return entries.filter((entry) => {
    if (group && entry.group !== group) return false;
    if (site && !servesSite(entry, site, siteDistrict)) return false;
    if (district && !entry.sites.some((s) => s.district === district)) return false;
    const text = normalize([entry.name, entry.title, ...entry.sites.map((s) => s.name)].join(" "));
    return words.every((word) => text.includes(word));
  });
}

/** For the square shown until someone has a photo. */
export function initials(name: string) {
  const parts = name.split(/\s+/).filter((part) => !/^(jr|sr|i{2,3}|iv)\.?$/i.test(part));
  return [parts[0], parts.length > 1 ? parts[parts.length - 1] : ""].map((part) => part?.[0] ?? "").join("");
}
