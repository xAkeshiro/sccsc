/**
 * Copy and photos for the v2 programs page (/v2/programs).
 *
 * The facts come from the live site's program and program highlight pages, and from the Experience Corps report for
 * 2023-24. The photos are temporary stock photos, like the home page's: see src/content/v2.ts.
 */
import type { Photo } from "./v2";

/** The hero's three panels, by age. `color` is the panel's label. */
export const programPanels: { id: string; who: string; name: string; body: string; color: "red" | "blue" | "yellow"; photo: Photo }[] = [
  {
    id: "expanded-learning",
    who: "Grades TK-12",
    name: "Expanded Learning",
    body: "Before school, after school and summer, at your child’s own school.",
    color: "red",
    photo: { src: "/photos/v2/programs-students.webp", alt: "Three smiling children leaning together on a playground ride", position: "48% 40%" },
  },
  {
    id: "youth-workforce",
    who: "High school students",
    name: "Youth Workforce",
    body: "A paid first job helping younger students, with coaching along the way.",
    color: "blue",
    photo: { src: "/photos/v2/programs-teens.webp", alt: "A young man helping a boy in glasses with his schoolwork", position: "84% 40%" },
  },
  {
    id: "experience-corps",
    who: "Adults 50 and older",
    name: "Experience Corps",
    body: "Volunteer a few hours a week and help a child learn to read.",
    color: "yellow",
    photo: { src: "/photos/v2/programs-adults.webp", alt: "An older woman smiling as she helps two children with their drawings", position: "70% 40%" },
  },
];

/** Around the school day. The school day itself sits between the first two. */
export const aroundTheDay: { name: string; body: string; photo: Photo }[] = [
  {
    name: "Before school",
    body: "Before-school care, plus TK and kindergarten readiness.",
    photo: { src: "/photos/v2/programs-before.webp", alt: "Two boys with backpacks hurrying up the school stairs", position: "55% 50%" },
  },
  {
    name: "After school",
    body: "Homework help, hands-on projects, the arts and time to play.",
    photo: { src: "/photos/v2/programs-after.webp", alt: "A boy in safety glasses holding up a flask while a girl watches, amazed", position: "50% 40%" },
  },
  {
    name: "Summer",
    body: "Summer learning, so students keep growing while school is out.",
    photo: { src: "/photos/v2/programs-summer.webp", alt: "Children cheering and jumping together in a park", position: "55% 60%" },
  },
];

export const internsPhoto: Photo = {
  src: "/photos/v2/programs-interns.webp",
  alt: "Five teenagers standing together in a school hallway with their books",
  position: "50% 45%",
};

export const youthWorkforce = [
  { name: "Paid work experience", body: "Support elementary students with tutoring, outside play and meaningful projects." },
  { name: "College and career readiness", body: "Get coaching through professional development and other opportunities." },
  { name: "Networking", body: "Meet other young people who are eager to grow and develop professionally." },
] as const;

/** From the 2023-24 performance report, prepared by Abt Global (October 2024). */
export const experienceCorpsResults = [
  { value: "116", label: "students tutored one on one" },
  { value: "43", label: "volunteer tutors" },
  { value: "1,701", label: "hours of tutoring" },
  { value: "99%", label: "of students read more words correctly by the end of the year" },
] as const;
export const experienceCorpsReport = "/wp-content/uploads/2025/11/EC-Sacramento-2023-2024-Impact-Report.pdf";

export const tutorRequirements = [
  "Be 50 or older",
  "Have a high school diploma or GED",
  "Pass a background check and a tuberculosis test",
  "Complete training before you start",
  "Give at least four hours a week, over two days, for the school year",
] as const;

export const programHighlights = [
  {
    name: "Center Stage",
    where: "Twin Rivers Unified",
    body: "Our annual night for student talent, with guitar solos, dance routines and artwork from their own projects.",
    href: "/program-highlight/center-stage",
  },
  {
    name: "SCUSD Block Party",
    where: "Sacramento City Unified",
    body: "A day of performances, exhibits and games at Hiram Johnson High School, for students, families and neighbors.",
    href: "/program-highlight/scusd-block-party",
  },
  {
    name: "STEAM Expo",
    where: "Natomas Unified",
    body: "Students built Lego cars to race, to climb King of the Hill and to push each other out of a sumo ring.",
    href: "/program-highlight/steam-expo",
  },
] as const;
