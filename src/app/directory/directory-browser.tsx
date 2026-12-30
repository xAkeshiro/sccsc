"use client";

import { Search } from "lucide-react";
import Image from "next/image";
import { type ReactNode, useMemo, useState } from "react";
import { cx } from "@/components/ui";
import { districts, org } from "@/content/site";
import {
  type DirectoryEntry,
  type DirectoryFilters,
  type DirectorySite,
  directoryGroups,
  districtContacts,
  filterDirectory,
} from "@/lib/directory";

const control = "h-14 w-full border border-ink-500 bg-white px-4 text-base text-ink-900";
const none: DirectoryFilters = { q: "", site: "", district: "", group: "" };

export function DirectoryBrowser({ entries, initial }: { entries: DirectoryEntry[]; initial: DirectoryFilters }) {
  /** Every site someone is assigned to, grouped by district for the menu. */
  const siteGroups = useMemo(() => {
    const sites = new Map(
      entries.flatMap((entry) => entry.sites.filter((site) => !site.districtwide).map((site) => [site.name, site] as const)),
    );
    const sorted = [...sites.values()].sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));
    return [...districts.map((d) => ({ id: d.id as string | null, label: d.name })), { id: null, label: "Other programs and offices" }]
      .map((group) => ({ ...group, sites: sorted.filter((site) => site.district === group.id) }))
      .filter((group) => group.sites.length > 0);
  }, [entries]);

  // Ignore filters in the address that don't match anything, such as a school that has since closed.
  const [filters, setFilters] = useState<DirectoryFilters>(() => ({
    q: initial.q,
    site: siteGroups.some((g) => g.sites.some((s) => s.name === initial.site)) ? initial.site : "",
    district: districts.some((d) => d.id === initial.district) ? initial.district : "",
    group: directoryGroups.some((g) => g.id === initial.group) ? initial.group : "",
  }));

  function update(change: Partial<DirectoryFilters>) {
    const next = { ...filters, ...change };
    setFilters(next);
    // Keep the address in step, so a search can be bookmarked or sent to a parent.
    const params = new URLSearchParams();
    if (next.site) params.set("site", next.site);
    if (next.district) params.set("district", next.district);
    if (next.group) params.set("role", next.group);
    if (next.q.trim()) params.set("q", next.q.trim());
    const query = params.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }

  function showSite(site: DirectorySite) {
    update(site.districtwide ? { ...none, district: site.district ?? "" } : { ...none, site: site.name });
    window.scrollTo({ top: 0 });
  }

  const results = filterDirectory(entries, filters);
  const filtered = Object.values(filters).some((value) => value.trim());
  // Under one school's own staff, the people who cover its whole district.
  const siteDistrict = siteGroups.find((group) => group.sites.some((site) => site.name === filters.site));
  const alsoHere =
    filters.site && !filters.group && !filters.q.trim() ? districtContacts(entries, (siteDistrict?.id ?? null) as DirectorySite["district"]) : [];
  const menuGroups = filters.district ? siteGroups.filter((group) => group.id === filters.district) : siteGroups;

  return (
    <>
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="mt-10 grid gap-5 bg-accent-50 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-[1fr_1.4fr_1fr_1.4fr]"
      >
        <Field label="District">
          <select
            value={filters.district}
            onChange={(event) => update({ district: event.target.value, site: "" })}
            className={control}
          >
            <option value="">All districts</option>
            {districts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="School or site">
          <select value={filters.site} onChange={(event) => update({ site: event.target.value })} className={control}>
            <option value="">All schools and sites</option>
            {menuGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.sites.map((site) => (
                  <option key={site.name} value={site.name}>
                    {site.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>
        <Field label="Role">
          <select value={filters.group} onChange={(event) => update({ group: event.target.value })} className={control}>
            <option value="">All roles</option>
            {directoryGroups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Search">
          <span className="relative block">
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-500" />
            <input
              type="search"
              value={filters.q}
              onChange={(event) => update({ q: event.target.value })}
              placeholder="School, name or job title"
              className={cx(control, "pl-12 placeholder:text-ink-500")}
            />
          </span>
        </Field>
      </form>

      <div className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <p role="status" className="text-lg text-ink-700">
          {results.length === 1 ? "1 person" : `${results.length} people`}
          {filters.site && ` at ${filters.site}`}
        </p>
        {filtered && (
          <button
            type="button"
            onClick={() => update(none)}
            className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
          >
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 && (
        <p className="mt-8 max-w-[52ch] border-t border-ink-100 pt-8 text-lg leading-relaxed text-ink-700">
          Nobody matches those filters. Try just the school’s name, or call us at{" "}
          <a href={org.phoneHref} className="font-semibold text-brand-600 underline underline-offset-4">
            {org.phone}
          </a>{" "}
          and we’ll connect you.
        </p>
      )}

      {directoryGroups.map((group) => (
        <People
          key={group.id}
          id={group.id}
          title={group.label}
          people={results.filter((entry) => entry.group === group.id)}
          onSite={showSite}
        />
      ))}
      <People id="district" title={`For every ${siteDistrict?.label} school`} people={alsoHere} onSite={showSite} />
    </>
  );
}

function People({
  id,
  title,
  people,
  onSite,
}: {
  id: string;
  title: string;
  people: DirectoryEntry[];
  onSite: (site: DirectorySite) => void;
}) {
  if (people.length === 0) return null;
  return (
    <section aria-labelledby={`group-${id}`} className="mt-12">
      <h2
        id={`group-${id}`}
        className="border-t-2 border-ink-900 pt-5 font-instrument text-2xl font-medium tracking-[-0.02em] sm:text-3xl"
      >
        {title}
      </h2>
      <ul className="mt-7 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {people.map((entry) => (
          <Profile key={entry.id} entry={entry} onSite={onSite} />
        ))}
      </ul>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-semibold">{label}</span>
      {children}
    </label>
  );
}

function initials(name: string) {
  const parts = name.split(/\s+/).filter((part) => !/^(jr|sr|i{2,3}|iv)\.?$/i.test(part));
  return [parts[0], parts.length > 1 ? parts[parts.length - 1] : ""].map((part) => part?.[0] ?? "").join("");
}

const SITES_SHOWN = 4;

function Profile({ entry, onSite }: { entry: DirectoryEntry; onSite: (site: DirectorySite) => void }) {
  const [expanded, setExpanded] = useState(false);
  const sites = expanded ? entry.sites : entry.sites.slice(0, SITES_SHOWN);
  const hidden = entry.sites.length - sites.length;

  return (
    <li className="flex gap-5">
      {entry.photo ? (
        <Image src={entry.photo} alt="" width={192} height={192} className="size-24 shrink-0 object-cover" />
      ) : (
        // Like the logo's seal: a red square with a thin white line just inside the edge.
        <span aria-hidden className="size-24 shrink-0 bg-brand-600 p-1.5 text-white">
          <span className="grid size-full place-items-center border border-white/80 font-garamond-text text-4xl leading-none">{initials(entry.name)}</span>
        </span>
      )}
      <div className="min-w-0">
        <h3 className="font-instrument text-xl font-medium leading-tight tracking-[-0.01em]">{entry.name}</h3>
        <p className="mt-1 text-ink-700">{entry.title}</p>
        {sites.length > 0 && (
          <ul aria-label="Schools and sites" className="mt-3 space-y-1">
            {sites.map((site) => (
              <li key={site.name}>
                <button
                  type="button"
                  onClick={() => onSite(site)}
                  className="text-left underline decoration-ink-300 underline-offset-4 hover:text-brand-600 hover:decoration-brand-600"
                >
                  {site.name}
                </button>
              </li>
            ))}
          </ul>
        )}
        {hidden > 0 && (
          <button type="button" onClick={() => setExpanded(true)} className="mt-1 font-semibold text-brand-600 hover:underline">
            Show {hidden} more
          </button>
        )}
        {entry.email && (
          <a href={`mailto:${entry.email}`} className="mt-3 block break-words font-semibold text-brand-600 underline-offset-4 hover:underline">
            {entry.email}
          </a>
        )}
      </div>
    </li>
  );
}
