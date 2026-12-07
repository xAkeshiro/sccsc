/**
 * Builds the site's "page not found" page in the v4 look, from the built contact page (public/contact-us/index.html):
 * the same header, footer, styles and scripts as every page, with only the photo banner, reworded. It writes
 * src/app/v4-not-found.generated.ts, which src/app/global-not-found.tsx serves (with a 404) for any address the site
 * doesn't have. Run with `npm run v4:build` (after build-v4-pages.ts).
 */
import { readFileSync, writeFileSync } from "node:fs";

const SOURCE = "public/contact-us/index.html";
const TARGET = "src/app/v4-not-found.generated.ts";
/** The contact page's photo banner, and the dark footer that ends every page (the footer template's section). */
const HERO = "830a81f";
const FOOTER = "2762c03";

const page = readFileSync(SOURCE, "utf8");

/** Replaces `find` in `text`, insisting it matches exactly `count` times, so a changed export fails loudly. */
function edit(text: string, find: string | RegExp, replace: string, count = 1) {
  const pattern =
    typeof find === "string"
      ? new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")
      : new RegExp(find.source, find.flags.includes("g") ? find.flags : `${find.flags}g`);
  const found = text.match(pattern)?.length ?? 0;
  if (found !== count) throw new Error(`Expected ${count} match(es) for ${pattern}, found ${found}`);
  return text.replace(pattern, replace);
}

/** Where the element opening at `start` ends (just after its closing tag). Elementor's markup is well formed. */
function elementEnd(html: string, start: number) {
  const tags = /<div\b|<\/div>/g;
  tags.lastIndex = start;
  let depth = 0;
  for (let m = tags.exec(html); m; m = tags.exec(html)) {
    depth += m[0] === "</div>" ? -1 : 1;
    if (depth === 0) return m.index + m[0].length;
  }
  throw new Error(`Unclosed element at ${start}`);
}

// <head>: the page's styles and scripts, in order, without what's about the contact page (its title, description,
// address and search data). The 404 gets its own title from global-not-found.tsx, and Next adds the charset and viewport.
const head = page.slice(page.indexOf("<head>") + "<head>".length, page.indexOf("</head>"));
const assets = head
  .replace(/<title>[\s\S]*?<\/title>/g, "")
  .replace(/<meta\b[^>]*>/g, "")
  .replace(/<link\b[^>]*\brel=["'](?:canonical|alternate|shortlink|https:\/\/api\.w\.org\/|EditURI|wlwmanifest|pingback|profile)["'][^>]*>/g, "")
  .replace(/<script\b[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/g, "");
for (const left of ["<title", 'rel="canonical"', "application/ld+json", "<meta"]) {
  if (assets.includes(left)) throw new Error(`Left in the head: ${left}`);
}

// <body>: its classes, and everything in it.
const bodyTag = page.match(/<body\b[^>]*\bclass="([^"]*)"[^>]*>/);
if (!bodyTag || bodyTag.index === undefined) throw new Error("No <body> found");
const bodyClass = bodyTag[1].replace(/\bpage-id-\d+\b/, "").replace(/\s+/g, " ").trim();
let body = page.slice(bodyTag.index + bodyTag[0].length, page.lastIndexOf("</body>"));

// The page's own sections go, but for the banner. Only the page's content (its wp-page element): the site header, with
// the menu, and the footer are templates of their own, before and after it.
const contentStart = body.lastIndexOf("<div", body.indexOf('data-elementor-type="wp-page"'));
const contentEnd = elementEnd(body, contentStart);
const sections = [...body.slice(contentStart, contentEnd).matchAll(/<div class="elementor-element elementor-element-([0-9a-f]{7}) [^"]*\be-parent\b/g)];
const ids = sections.map((m) => m[1]);
if (!ids.includes(HERO)) throw new Error(`Banner not found in ${SOURCE}: ${ids.join(", ")}`);
for (const m of sections.reverse()) {
  if (m[1] === HERO || m.index === undefined) continue;
  const at = contentStart + m.index;
  body = body.slice(0, at) + body.slice(elementEnd(body, at));
}
if (!body.includes('data-elementor-type="header"') || !body.includes("elementor-nav-menu")) throw new Error("The site header went missing");
if (!body.includes(`elementor-element-${FOOTER} `)) throw new Error("The site footer went missing");

// The banner, reworded.
const heroStart = body.indexOf(`<div class="elementor-element elementor-element-${HERO} `);
const heroEnd = elementEnd(body, heroStart);
let hero = body.slice(heroStart, heroEnd);
hero = edit(hero, "Serving Sacramento’s Communities Since 1978", "Page not found");
hero = edit(
  hero,
  /(<h1 class="elementor-heading-title[^"]*">)[\s\S]*?(<\/h1>)/,
  "$1" +
    ["We", "couldn’t", "find"].map((w, i) => `<span class="v4-w" style="--i:${i}">${w}</span> `).join("") +
    '<span class="v4-w" style="--i:3"><span class="v4-word-highlight">that page</span></span>$2',
);
hero = edit(
  hero,
  "We’re here to answer your questions, connect you to resources, and support you every step of the way.",
  "The address may be mistyped, or the page may have moved. Start from the home page, or call us at (916) 442-4228 and we’ll help you find it.",
);
hero = edit(hero, 'href="/programs/"', 'href="/"');
hero = edit(hero, "Explore Programs", "Go to the home page");
body = body.slice(0, heroStart) + hero + body.slice(heroEnd);

// No menu item is the current page.
body = body
  .replace(/\s(?:current-menu-item|current_page_item|elementor-item-active)\b/g, "")
  .replace(/\saria-current="page"/g, "");

const html = assets.trim() + "\n" + body.trim();
writeFileSync(
  TARGET,
  "// Generated by scripts/build-v4-not-found.ts (npm run v4:build) from public/contact-us/index.html. Don't edit by hand.\n\n" +
    `/** The classes on the page's <body>. */\nexport const NOT_FOUND_BODY_CLASS = ${JSON.stringify(bodyClass)};\n\n` +
    `/** The page's styles and scripts, then its header, photo banner and footer. */\nexport const NOT_FOUND_HTML = ${JSON.stringify(html)};\n`,
);
console.log(`✓ ${TARGET}  ${Math.round(html.length / 1024)} KB, with the header, the banner (${HERO}) and the footer (${FOOTER})`);
