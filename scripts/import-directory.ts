/**
 * Builds src/content/directory.json (the /directory page) from the staff spreadsheet.
 *
 *   npm run directory:import -- private/staff.csv            writes the file
 *   npm run directory:import -- private/staff.csv --dry-run  only prints the summary
 *
 * Save the spreadsheet as CSV into private/, which git ignores. Only these columns are read, under
 * any of the names in COLUMNS: name (or first and last name), job title, site(s), district, email
 * and status. Every other column is ignored. Only executive staff, program managers and
 * coordinators are kept, and only @sccsc.org email addresses, because payroll exports often hold
 * personal ones. Photos already set in directory.json are kept.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { districts, type DistrictId } from "../src/content/site";
import { type DirectoryEntry, directoryGroups, groupForTitle, normalize } from "../src/lib/directory";

const OUT = path.join(__dirname, "../src/content/directory.json");

const COLUMNS = {
  name: ["name", "full name", "employee name", "employee", "staff name", "worker name"],
  first: ["first name", "first", "given name", "preferred name"],
  last: ["last name", "last", "family name", "surname"],
  title: ["job title", "title", "position", "role", "job"],
  sites: ["sites", "site", "site(s)", "school", "schools", "school site", "location", "locations", "work location", "site name"],
  district: ["district", "school district"],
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

/** "Last, First" becomes "First Last"; "Lee, Jr." style suffixes are left alone. */
function displayName(name: string) {
  const [last, first, ...rest] = name.split(",").map((part) => part.trim());
  return first && rest.length === 0 && !/^(jr|sr|i{2,3}|iv)\.?$/i.test(first) ? `${first} ${last}` : name;
}

function main() {
  const args = process.argv.slice(2);
  const file = args.find((arg) => !arg.startsWith("--"));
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
  const entries = new Map<string, DirectoryEntry>();
  const leftOut = new Map<string, number>();
  const conflicts: string[] = [];
  let inactive = 0;
  let personalEmails = 0;

  for (const row of rows.slice(headerAt + 1)) {
    const get = (key: keyof typeof COLUMNS) => (at[key] < 0 ? "" : (row[at[key]] ?? ""));
    const name = (at.name >= 0 ? displayName(get("name")) : `${get("first")} ${get("last")}`).replace(/\s+/g, " ").trim();
    if (!name) continue;
    if (/\b(terminated|inactive|separated|former)\b/i.test(get("status"))) {
      inactive++;
      continue;
    }
    const title = get("title").replace(/\s+/g, " ");
    const group = groupForTitle(title);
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
      .map((site) => ({ name: site, district: findDistrict(site) ?? findDistrict(get("district")) }));

    // Without an email to tell them apart, two people with the same name would merge, so say so.
    const id = normalize(name).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const existing = entries.get(id);
    if (existing) {
      if (existing.title !== title || (email && existing.email && existing.email !== email)) conflicts.push(name);
      for (const site of sites) if (!existing.sites.some((s) => s.name === site.name)) existing.sites.push(site);
      existing.email ??= email;
      continue;
    }
    const photo = previous.get(id)?.photo;
    entries.set(id, { id, name, title, group, sites, email, ...(photo ? { photo } : {}) });
  }

  const order = directoryGroups.map((group) => group.id);
  const list = [...entries.values()].sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || a.name.localeCompare(b.name));

  for (const group of directoryGroups) console.log(`${group.label}: ${list.filter((e) => e.group === group.id).length}`);
  console.log(`Sites: ${new Set(list.flatMap((e) => e.sites.map((s) => s.name))).size}`);
  const noDistrict = [...new Set(list.flatMap((e) => e.sites.filter((s) => !s.district).map((s) => s.name)))];
  if (noDistrict.length) console.log(`Sites with no district: ${noDistrict.join("; ")}`);
  const noSite = list.filter((e) => e.group !== "executive" && e.sites.length === 0);
  if (noSite.length) console.log(`No site listed: ${noSite.map((e) => e.name).join("; ")}`);
  if (personalEmails) console.log(`Emails left out (not @sccsc.org): ${personalEmails}`);
  if (inactive) console.log(`No longer employed, left out: ${inactive}`);
  if (conflicts.length) console.log(`Check: listed more than once with different details, first row kept: ${[...new Set(conflicts)].join("; ")}`);
  if (leftOut.size) {
    console.log("Job titles left out:");
    for (const [title, count] of [...leftOut].sort((a, b) => b[1] - a[1])) console.log(`  ${count} × ${title}`);
  }

  if (args.includes("--dry-run")) return console.log("Dry run: nothing written.");
  if (list.length === 0) {
    console.error("Nobody matched, so directory.json was left as it was.");
    process.exit(1);
  }
  writeFileSync(OUT, `${JSON.stringify(list, null, 2)}\n`);
  console.log(`✓ Wrote ${list.length} profiles to src/content/directory.json`);
}

main();
