/**
 * Builds src/content/directory.json (the /directory page) from the staff spreadsheet.
 *
 *   npm run directory:import -- private/staff.csv                       writes the file
 *   npm run directory:import -- private/staff.csv --dry-run             only prints the summary
 *   npm run directory:import -- private/staff.csv --out private/x.json  writes somewhere else
 *
 * Save the spreadsheet as CSV into private/, which git ignores. Only these columns are read, under any of the names in
 * COLUMNS: name (or first and last name), job title, site(s), district, email and status. Every other column is ignored.
 *
 * Kept: executive staff, titled administration staff, program managers and coordinators whose status is active or inactive. Left out: everyone
 * terminated, and every other job title. Only @sccsc.org emails are used, because payroll exports often hold personal
 * ones. Photos and emails already in directory.json are kept when the spreadsheet has none.
 *
 * Corrections go in private/directory-corrections.json, by the name shown on the page: a new job title, or null to leave
 * someone out, e.g. { "Jane Doe": "HR Director", "John Roe": null }. They're applied over the spreadsheet every time.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { districts, type DistrictId } from "../src/content/site";
import { siteNames } from "../src/content/site-names";
import { type DirectoryEntry, type DirectorySite, directoryGroups, groupForTitle, normalize } from "../src/lib/directory";

const OUT = path.join(__dirname, "../src/content/directory.json");
const CORRECTIONS = path.join(__dirname, "../private/directory-corrections.json");

const COLUMNS = {
  name: ["name", "full name", "employee name", "employee", "staff name", "worker name"],
  first: ["first name", "first", "given name", "preferred name"],
  last: ["last name", "last", "family name", "surname"],
  title: ["job title", "title", "position", "role", "job"],
  sites: ["sites", "site", "site(s)", "school", "schools", "school site", "location", "locations", "work location", "site name", "organization (level 2)"],
  district: ["district", "school district", "organization (level 1)"],
  email: ["work email", "email", "email address", "work email address", "e-mail"],
  status: ["status", "employment status", "worker status", "employee status"],
};

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') cell += text[++i];
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (c !== "\r") cell += c;
  }
  if (cell || row.length) rows.push([...row, cell]);
  return rows.map((r) => r.map((value) => value.trim())).filter((r) => r.some(Boolean));
}

function findDistrict(text: string): DistrictId | null {
  const value = normalize(text);
  if (!value) return null;
  const match = districts.find(
    (d) => new RegExp(`\\b${d.short}\\b`, "i").test(value) || value.includes(normalize(d.name).replace(" unified", "")),
  );
  return match?.id ?? null;
}

const SUFFIX = /^(jr|sr|i{2,3}|iv)\.?$/i;

/** "DOE III III, JANE Q" becomes "Jane Doe III": first name first, without a middle initial or a doubled suffix. */
function displayName(name: string) {
  const [last, first, ...rest] = name.split(",").map((part) => part.trim());
  let words = (first && rest.length === 0 && !SUFFIX.test(first) ? `${first} ${last}` : name).split(/\s+/);
  // Paychex puts the middle initial after the first name.
  words = words.filter((word, i) => !(i > 0 && i < words.length - 1 && /^[a-z]\.?$/i.test(word)));
  words = words.filter((word, i) => !(SUFFIX.test(word) && words.indexOf(word) !== i));
  const shouting = words.join(" ") === words.join(" ").toUpperCase();
  return words
    .map((word) => (shouting && !SUFFIX.test(word) ? word.toLowerCase().replace(/(^|[-'’])\p{L}/gu, (c) => c.toUpperCase()) : word))
    .join(" ");
}

/** "Sr Program Manager Float" becomes "Senior Program Manager, Float". */
function displayTitle(title: string) {
  return title.replace(/^sr\.?\s/i, "Senior ").replace(/\s+float$/i, ", Float");
}

/** Executives are listed by seniority; everyone else by name. */
const SENIORITY = [/^(executive director|president|ceo|chief executive)/i, /\bdeputy\b/i, /\bchief\b|^c[fo]o$/i];
function seniority(entry: DirectoryEntry) {
  const rank = SENIORITY.findIndex((title) => title.test(entry.title));
  return entry.group !== "executive" || rank < 0 ? SENIORITY.length : rank;
}

const unnamed = new Set<string>();

/** A site from the spreadsheet: "133 LEONARDO DA VINC", "101 SCUSD (Direct) ALL", or just a name. */
function toSite(raw: string, district: DistrictId | null): DirectorySite {
  if (/\((in)?direct\)/i.test(raw)) {
    const name = districts.find((d) => d.id === district)?.name;
    return name ? { name: `All ${name} schools`, district, districtwide: true } : { name: "Main office", district: null };
  }
  const code = raw.match(/^(\d{3})\s/)?.[1];
  if (code && siteNames[code]) return { name: siteNames[code], district: code === "021" ? null : district };
  if (code) unnamed.add(raw);
  return { name: raw.replace(/^\d{3}\s+/, ""), district };
}

function main() {
  const args = process.argv.slice(2);
  const out = args.includes("--out") ? path.resolve(args[args.indexOf("--out") + 1]) : OUT;
  const file = args.find((arg, i) => !arg.startsWith("--") && args[i - 1] !== "--out");
  if (!file || !existsSync(file)) {
    console.error("Usage: npm run directory:import -- <staff.csv> [--dry-run]");
    process.exit(1);
  }

  const rows = parseCsv(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  // Reports often start with a title line or two, so look for the row that has the job title column.
  const headerAt = rows.findIndex((row) => row.some((cell) => COLUMNS.title.includes(normalize(cell))));
  if (headerAt < 0) {
    console.error(`No job title column found. Name it one of: ${COLUMNS.title.join(", ")}.`);
    process.exit(1);
  }
  const header = rows[headerAt].map(normalize);
  const column = (key: keyof typeof COLUMNS) => {
    for (const label of COLUMNS[key]) if (header.includes(label)) return header.indexOf(label);
    return -1;
  };
  const at = Object.fromEntries(Object.keys(COLUMNS).map((key) => [key, column(key as keyof typeof COLUMNS)])) as Record<
    keyof typeof COLUMNS,
    number
  >;
  if (at.name < 0 && (at.first < 0 || at.last < 0)) {
    console.error("No name column found. Add a “Name” column, or “First name” and “Last name”.");
    process.exit(1);
  }

  const previous = new Map((JSON.parse(readFileSync(OUT, "utf8")) as DirectoryEntry[]).map((entry) => [entry.id, entry]));
  const corrections: Record<string, string | null> = existsSync(CORRECTIONS) ? JSON.parse(readFileSync(CORRECTIONS, "utf8")) : {};
  // Matched without regard to capitals, because some names in the spreadsheet are all capitals. The correction's spelling wins.
  const spelling = new Map(Object.keys(corrections).map((name) => [normalize(name), name]));
  const corrected = new Set<string>();
  const entries = new Map<string, DirectoryEntry>();
  const leftOut = new Map<string, number>();
  const conflicts: string[] = [];
  let terminated = 0;
  const statuses = new Map<string, number>();
  let personalEmails = 0;

  for (const row of rows.slice(headerAt + 1)) {
    const get = (key: keyof typeof COLUMNS) => (at[key] < 0 ? "" : (row[at[key]] ?? ""));
    const listed = (at.name >= 0 ? displayName(get("name")) : `${get("first")} ${get("last")}`).replace(/\s+/g, " ").trim();
    if (!listed) continue;
    const name = spelling.get(normalize(listed)) ?? listed;
    if (/\b(terminated|separated|former)\b/i.test(get("status"))) {
      terminated++;
      continue;
    }
    if (name in corrections) corrected.add(name);
    if (corrections[name] === null) continue;
    const title = corrections[name] ?? displayTitle(get("title").replace(/\s+/g, " "));
    // Anyone given a title in the corrections is meant to be listed, whatever it is.
    const group = groupForTitle(title) ?? (corrections[name] ? "administration" : null);
    if (!group) {
      leftOut.set(title || "(no title)", (leftOut.get(title || "(no title)") ?? 0) + 1);
      continue;
    }

    const rawEmail = get("email").toLowerCase();
    const email = /^[^@\s]+@sccsc\.org$/.test(rawEmail) ? rawEmail : null;
    if (rawEmail && !email) personalEmails++;

    const sites = get("sites")
      .split(/[;\n|]|,(?=\s)/)
      .map((site) => site.trim())
      .filter(Boolean)
      .map((site) => toSite(site, findDistrict(get("district")) ?? findDistrict(site)));

    // Without an email to tell them apart, two people with the same name would merge, so say so.
    const id = normalize(name).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    statuses.set(get("status") || "no status", (statuses.get(get("status") || "no status") ?? 0) + 1);
    const existing = entries.get(id);
    if (existing) {
      if (existing.title !== title || (email && existing.email && existing.email !== email)) conflicts.push(name);
      for (const site of sites) if (!existing.sites.some((s) => s.name === site.name)) existing.sites.push(site);
      existing.email ??= email;
      continue;
    }
    const before = previous.get(id);
    entries.set(id, { id, name, title, group, sites, email: email ?? before?.email ?? null, ...(before?.photo ? { photo: before.photo } : {}) });
  }

  const order = directoryGroups.map((group) => group.id);
  const list = [...entries.values()].sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || seniority(a) - seniority(b) || a.name.localeCompare(b.name));

  for (const group of directoryGroups) console.log(`${group.label}: ${list.filter((e) => e.group === group.id).length}`);
  console.log(`Sites: ${new Set(list.flatMap((e) => e.sites.map((s) => s.name))).size}`);
  const noDistrict = [...new Set(list.flatMap((e) => e.sites.filter((s) => !s.district).map((s) => s.name)))];
  if (noDistrict.length) console.log(`Sites with no district: ${noDistrict.join("; ")}`);
  const noSite = list.filter((e) => e.group !== "executive" && e.sites.length === 0);
  if (noSite.length) console.log(`No site listed: ${noSite.map((e) => e.name).join("; ")}`);
  if (personalEmails) console.log(`Emails left out (not @sccsc.org): ${personalEmails}`);
  console.log(`Kept by status: ${[...statuses].map(([status, count]) => `${count} ${status}`).join(", ")}`);
  if (terminated) console.log(`Terminated, left out: ${terminated}`);
  if (corrected.size) console.log(`Corrections applied: ${corrected.size}`);
  const unmatched = Object.keys(corrections).filter((name) => !corrected.has(name));
  if (unmatched.length) console.log(`Corrections that match nobody, so check the name: ${unmatched.join("; ")}`);
  if (unnamed.size) console.log(`Not in site-names.ts, so the name may be cut off: ${[...unnamed].join("; ")}`);
  if (conflicts.length) console.log(`Check: listed more than once with different details, first row kept: ${[...new Set(conflicts)].join("; ")}`);
  if (leftOut.size) {
    console.log("Job titles left out:");
    for (const [title, count] of [...leftOut].sort((a, b) => b[1] - a[1])) console.log(`  ${count} × ${title}`);
  }

  if (args.includes("--dry-run")) return console.log("Dry run: nothing written.");
  if (list.length === 0) {
    console.error("Nobody matched, so nothing was written.");
    process.exit(1);
  }
  writeFileSync(out, `${JSON.stringify(list, null, 2)}\n`);
  console.log(`✓ Wrote ${list.length} profiles to ${path.relative(process.cwd(), out)}`);
}

main();
