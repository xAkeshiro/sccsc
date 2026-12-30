/**
 * Copy and photos for the v2 home page (/v2).
 *
 * The facts come from the live site's own pages (Home, Expanded Learning, About us, Careers and
 * Experience Corps). Change them here, not in the page.
 */
import type { DistrictId } from "./site";

export type Photo = {
  /** Path under public/. Leave null to show a labeled placeholder. */
  src: string | null;
  /** Describe what's actually in the photo; screen readers read it aloud. */
  alt: string;
  /** Which part of the photo to keep when it's cropped (CSS object-position). */
  position?: string;
  /** In the hero's mosaic, only show it in a small, one-cell square: wide, tall and big tiles cut in too close. */
  smallOnly?: true;
};

/**
 * TEMPORARY stock photos, not the Center's students. To replace one, put the new file in
 * public/photos/v2/, then update its `src` and `alt` here. Credits: public/photos/v2/CREDITS.md.
 * TODO(client): use the Center's own photos, with a signed media release for every child pictured.
 */
export const v2Photos = {
  expandedLearning: {
    src: "/photos/v2/expanded-learning.webp",
    alt: "An instructor and three students building robots at a table",
    position: "45% 50%",
  },
  youthWorkforce: {
    src: "/photos/v2/youth-workforce.webp",
    alt: "Two young people working together over a laptop and an open notebook",
    position: "50% 35%",
  },
  experienceCorps: {
    src: "/photos/v2/experience-corps.webp",
    alt: "An older woman smiling as she helps a boy at a table",
    position: "60% 35%",
  },
  careers: {
    src: "/photos/v2/careers.webp",
    alt: "A teacher high-fiving a student at a classroom table while other children smile",
    position: "55% 50%",
  },
} satisfies Record<string, Photo>;

/**
 * The hero's facts. They pop up one at a time, in this order; the first is there when the page opens. Labels need to be
 * short: on a phone the squares are about 120px wide.
 */
export const v2HeroFacts = [
  { value: "13,000+", label: "students every school day" },
  { value: "95+", label: "partner schools" },
  { value: "4", label: "school districts" },
  { value: "20+", label: "years supporting communities" },
  { value: "200+", label: "youth leaders since 2023" },
] as const;

/**
 * The hero's four photo tiles. Each fades through its own list, starting with the first photo. A list can
 * be any length; a tile with one photo just stays on it. Tiles change between squares, wide and tall, so photos with the
 * people near the middle work best. Mark one that doesn't crop well `smallOnly`, and keep at least two others in its list. Stock photos too: see the note above.
 */
export const v2HeroPhotos = {
  friends: [
    { src: "/photos/v2/hero-large.webp", alt: "Five smiling children with backpacks, standing arm in arm outside a school", position: "50% 40%" },
    { src: "/photos/v2/hero-large-2.webp", alt: "A woman reading a picture book to a circle of young children", position: "60% 40%" },
    { src: "/photos/v2/hero-large-3.webp", alt: "Two students sitting back to back with books in front of library shelves", position: "50% 60%" },
    { src: "/photos/v2/hero-large-4.webp", alt: "A boy with an arm around his friend in a school hallway", position: "85% 40%" },
  ],
  art: [
    { src: "/photos/v2/hero-top.webp", alt: "A girl in a red sweatshirt painting at an easel", position: "100% 50%" },
    { src: "/photos/v2/hero-top-2.webp", alt: "A girl painting a yellow shape on a small canvas", position: "50% 50%", smallOnly: true },
    { src: "/photos/v2/hero-top-3.webp", alt: "A boy in a striped shirt painting at an easel", position: "35% 50%" },
  ],
  playing: [
    { src: "/photos/v2/hero-left.webp", alt: "Children chasing a soccer ball across a school field", position: "75% 50%" },
    { src: "/photos/v2/hero-left-2.webp", alt: "Children laughing as they run toward a soccer net", position: "55% 60%" },
    { src: "/photos/v2/hero-left-3.webp", alt: "A boy and a girl racing for a soccer ball", position: "50% 60%" },
  ],
  reading: [
    { src: "/photos/v2/hero-right.webp", alt: "A smiling girl holding an open book in a library", position: "50% 25%", smallOnly: true },
    { src: "/photos/v2/hero-right-2.webp", alt: "A girl reading a large book at a library table", position: "12% 50%" },
    { src: "/photos/v2/hero-right-3.webp", alt: "A girl absorbed in a picture book", position: "30% 50%" },
  ],
} satisfies Record<string, Photo[]>;

/**
 * In the order the partnerships began. School counts are from the Center's site list of December 2026 (96 schools). A youth
 * internship program at a school that's already on the list isn't counted again.
 * Their logos are in src/lib/district-logos.ts.
 * TODO(client): get each district's OK to show its logo.
 */
export const v2Districts: {
  id: DistrictId;
  since: string;
  name: string;
  body: string;
  facts: { value: string; label: string }[];
}[] = [
  {
    id: "scusd",
    since: "1998",
    name: "Sacramento City Unified",
    body: "Our very first after-school program opened here. Today it’s before-school care, TK and kindergarten readiness, K-12 after-school enrichment and summer learning.",
    facts: [{ value: "38", label: "schools" }],
  },
  {
    id: "egusd",
    since: "2000s",
    name: "Elk Grove Unified",
    body: "Homework help, literacy support and cultural enrichment, planned with site principals and district administrators as the community grew.",
    facts: [{ value: "28", label: "schools" }],
  },
  {
    id: "trusd",
    since: "2011",
    name: "Twin Rivers Unified",
    body: "Before- and after-school programs for families in North Highlands, Del Paso, Hagginwood, Rio Linda and Foothill Farms, plus paid internships at five high schools.",
    facts: [
      { value: "25", label: "schools" },
      { value: "3,300+", label: "students a day" },
    ],
  },
  {
    id: "nusd",
    since: "2018",
    name: "Natomas Unified",
    body: "Through the LEAP Academy, students get academic support and structured enrichment with a strong focus on literacy.",
    facts: [
      { value: "5", label: "schools" },
      { value: "600", label: "students" },
    ],
  },
];

/** TODO(client): confirm this list and add anyone missing, with each partner's OK to show its logo. */
export const v2Partners: {
  name: string;
  body: string;
  logo?: { src: string; width: number; height: number };
}[] = [
  {
    name: "AARP Foundation Experience Corps",
    body: "We host the Sacramento program, where adults 50 and older tutor first through third graders in reading.",
    // The right half of the Center's own partner lockup (EC-Sacramento-2022-Lockup.webp on the current site).
    logo: { src: "/brand/partners/aarp-experience-corps.png", width: 631, height: 168 },
  },
  {
    name: "AmeriCorps VISTA",
    body: "National service members who have worked alongside our Experience Corps team.",
    // VISTA no longer has its own logo: AmeriCorps' brand guidelines (2026) say to use the main one for it, unaltered.
    logo: { src: "/brand/partners/americorps.png", width: 900, height: 210 },
  },
  {
    name: "ASES, 21st CCLC and ELO-P",
    body: "The state and federal after-school programs behind our work in Elk Grove schools.",
  },
];

export const v2Programs = {
  expandedLearning: {
    name: "Expanded Learning",
    who: "Grades TK-12, before and after school",
    body: "Homework help, hands-on projects, the arts and time to play, at the school your child already goes to.",
    href: "/v2/programs#expanded-learning",
  },
  youthWorkforce: {
    name: "Youth Workforce",
    who: "High school students",
    body: "Paid work supporting elementary students, with career coaching along the way. More than 200 youth since 2023.",
    href: "/v2/programs#youth-workforce",
  },
  experienceCorps: {
    name: "Experience Corps",
    who: "Volunteers 50 and older",
    body: "Trained tutors who help children become great readers by the end of third grade.",
    href: "/v2/programs#experience-corps",
  },
} as const;

/** From the Experience Corps page. */
export const v2Quote = {
  text: "All of a sudden my students who were tutored by Experience Corps started volunteering to read aloud in class! And they sounded amazing!",
  who: "Sacramento school staff",
};

export const v2Highlights = [
  {
    name: "Center Stage",
    body: "Artwork born out of project-based learning, and performances on stage.",
    href: "/program-highlight/center-stage",
  },
  {
    name: "SCUSD Block Party",
    body: "Students, families and neighbors celebrating the cultures that make up Sacramento.",
    href: "/program-highlight/scusd-block-party",
  },
  {
    name: "STEAM Expo",
    body: "Students from across Natomas Unified taking on Lego design challenges.",
    href: "/program-highlight/steam-expo",
  },
] as const;

export const v2Roles = [
  { name: "Team Leader", type: "Part-time", href: "/v2/careers#team-leader" },
  { name: "Program Coordinator", type: "Full-time", href: "/v2/careers#program-coordinator" },
  { name: "Program Manager", type: "Full-time", href: "/v2/careers#program-manager" },
] as const;

export const applyUrl = "https://jobs.appone.com/Sacramento-Chinese";

/** The Center's core values, from the live site's About page. */
export const v2Values = [
  { name: "Excellence", body: "We’re always learning, growing and trying new things, so our community can thrive." },
  { name: "Caring", body: "Everyone deserves to feel valued, supported and uplifted." },
  { name: "Respect", body: "We honor the dignity, culture and perspective of every person we meet." },
  { name: "Community", body: "We bring families, schools, partners and neighbors together." },
  { name: "Teamwork", body: "Lasting change is never achieved alone." },
] as const;
