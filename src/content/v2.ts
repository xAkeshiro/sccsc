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
};

/**
 * TEMPORARY stock photos, not the Center's students. To replace one, put the new file in
 * public/photos/v2/, then update its `src` and `alt` here. Credits: public/photos/v2/CREDITS.md.
 * TODO(client): use the Center's own photos, with a signed media release for every child pictured.
 */
export const v2Photos = {
  heroLarge: {
    src: "/photos/v2/hero-large.webp",
    alt: "Five smiling children with backpacks, standing arm in arm outside a school",
    position: "50% 40%",
  },
  heroTop: {
    src: "/photos/v2/hero-top.webp",
    alt: "A girl in a red sweatshirt painting at an easel",
    position: "100% 50%",
  },
  heroLeft: {
    src: "/photos/v2/hero-left.webp",
    alt: "Children chasing a soccer ball across a school field",
    position: "75% 50%",
  },
  heroRight: {
    src: "/photos/v2/hero-right.webp",
    alt: "A smiling girl holding an open book in a library",
    position: "50% 25%",
  },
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
 * In the order the partnerships began. Their logos are in src/lib/district-logos.ts.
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
    facts: [{ value: "40+", label: "schools" }],
  },
  {
    id: "egusd",
    since: "2000s",
    name: "Elk Grove Unified",
    body: "Homework help, literacy support and cultural enrichment, planned with site principals and district administrators as the community grew.",
    facts: [{ value: "Dozens", label: "of after-school programs" }],
  },
  {
    id: "trusd",
    since: "2011",
    name: "Twin Rivers Unified",
    body: "Before- and after-school programs for families in North Highlands, Del Paso, Hagginwood, Rio Linda and Foothill Farms, plus paid internships at five high schools.",
    facts: [
      { value: "26", label: "schools" },
      { value: "3,300+", label: "students a day" },
    ],
  },
  {
    id: "nusd",
    since: "2018",
    name: "Natomas Unified",
    body: "Through the LEAP Academy, students get academic support and structured enrichment with a strong focus on literacy.",
    facts: [
      { value: "4", label: "schools" },
      { value: "600", label: "students" },
    ],
  },
];

/** TODO(client): confirm this list and add anyone missing, with logos and permission to use them. */
export const v2Partners = [
  {
    name: "AARP Foundation Experience Corps",
    body: "We host the Sacramento program, where adults 50 and older tutor first through third graders in reading.",
  },
  {
    name: "AmeriCorps VISTA",
    body: "National service members who have worked alongside our Experience Corps team.",
  },
  {
    name: "ASES, 21st CCLC and ELO-P",
    body: "The state and federal after-school programs behind our work in Elk Grove schools.",
  },
] as const;

export const v2Programs = {
  expandedLearning: {
    name: "Expanded Learning",
    who: "Grades TK-12, before and after school",
    body: "Homework help, hands-on projects, the arts and time to play, at the school your child already goes to.",
    href: "/programs/expanded-learning",
  },
  youthWorkforce: {
    name: "Youth Workforce",
    who: "High school students",
    body: "Paid work supporting elementary students, with career coaching along the way. More than 200 youth since 2023.",
    href: "/programs/youth-workforce-program-sacramento",
  },
  experienceCorps: {
    name: "Experience Corps",
    who: "Volunteers 50 and older",
    body: "Trained tutors who help children become great readers by the end of third grade.",
    href: "/programs/aarp-foundation-experience-corps-volunteer-tutor-program",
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
  { name: "Team Leader", type: "Part-time", href: "/careers/team-leader" },
  { name: "Program Coordinator", type: "Full-time", href: "/careers/program-coordinator" },
  { name: "Program Manager", type: "Full-time", href: "/careers/program-manager" },
] as const;

export const applyUrl = "https://jobs.appone.com/Sacramento-Chinese";
