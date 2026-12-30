/**
 * Copy and photos for the v2 about page (/v2/about).
 *
 * The mission, history and district dates come from the live site's About and Expanded Learning pages. The photos are
 * temporary stock photos, so none of them stand for the Center's own history: the timeline uses logos instead.
 */
import type { DistrictId } from "./site";
import type { Photo } from "./v2";

/** Word for word from the live site. */
export const mission =
  "To assist immigrants, refugees and other under-served individuals in the greater Sacramento area to achieve economic self-sufficiency, social empowerment, and cultural appreciation.";

export type Milestone = {
  /** Digits, and an "s" for a decade. The big year on the page rolls from one to the next. */
  year: string;
  title: string;
  body: string;
  /** What's shown under it. */
  show: "seal" | "aarp" | "youth" | "today" | DistrictId | null;
};

/** In order. The last one, today, is added by the page, with the current year. */
export const milestones: Milestone[] = [
  {
    year: "1978",
    title: "The Center opens",
    body: "It begins as a small support network, helping newly arrived Chinese immigrants settle in and adapt to a new culture.",
    show: "seal",
  },
  {
    year: "1998",
    title: "Our first after-school program",
    body: "It opens with Sacramento City Unified, and grows into a partnership that has lasted more than 25 years.",
    show: "scusd",
  },
  {
    year: "2000s",
    title: "Elk Grove joins in",
    body: "We start programs at Elk Grove Unified’s elementary schools, with homework help, literacy support and family engagement.",
    show: "egusd",
  },
  {
    year: "2011",
    title: "Into Twin Rivers",
    body: "Programs begin for families in North Highlands, Del Paso, Hagginwood, Rio Linda and Foothill Farms.",
    show: "trusd",
  },
  {
    // From AARP's own page for the City of Sacramento program.
    year: "2016",
    title: "Experience Corps comes to Sacramento",
    body: "We begin hosting the program, and adults 50 and older start tutoring young readers.",
    show: "aarp",
  },
  {
    year: "2018",
    title: "Natomas makes four",
    body: "We become a core program provider for Natomas Unified, through its LEAP Academy.",
    show: "nusd",
  },
  {
    year: "2020",
    title: "Staying connected",
    body: "When the pandemic closes campuses, our programs move online to keep students learning and connected.",
    show: null,
  },
  {
    year: "2023",
    title: "Youth Workforce begins",
    body: "High schoolers get paid first jobs helping younger students, with coaching along the way.",
    show: "youth",
  },
];

export const today = {
  title: "Today",
  body: "We’re still building on what started in 1978, now with students and families of every background.",
};

export const aboutPhotos = {
  walk: { src: "/photos/v2/about-walk.webp", alt: "A smiling mother walking hand in hand with her daughter", position: "50% 55%" },
  family: { src: "/photos/v2/about-family.webp", alt: "A family of six smiling together on a blanket in a park", position: "50% 50%" },
  volunteers: { src: "/photos/v2/about-volunteers.webp", alt: "Four volunteers in matching shirts laughing together", position: "50% 40%" },
} satisfies Record<string, Photo>;
