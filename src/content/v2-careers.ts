/**
 * Copy and photos for the v2 careers page (/v2/careers).
 *
 * The roles, pay and requirements come from the live site's job pages, and the values from its About page. The photos are
 * temporary stock photos, like the home page's: see src/content/v2.ts.
 *
 * TODO(client): Team Leader pay starts at $17, but California's minimum wage is $17.40 from January 1, 2027. Update it here
 * and on the live job page once HR confirms the new range, and have HR check the Coordinator salary against the 2027 rules.
 */
import type { Photo } from "./v2";

export type CareerRole = {
  id: string;
  name: string;
  type: string;
  pay: { amount: string; per: string };
  /** What the role leads, for the hero's steps. */
  leads: { before?: string; value: string; label: string };
  does: string[];
  needs: string[];
  href: string;
};

/** From the first step to the last. */
export const careerRoles: CareerRole[] = [
  {
    id: "team-leader",
    name: "Team Leader",
    type: "Part-time or contract",
    pay: { amount: "$17 to $19.50", per: "an hour" },
    leads: { before: "Up to", value: "20", label: "students" },
    does: [
      "Lead homework help, enrichment and recreation",
      "Keep a classroom of up to 20 students safe and engaged",
      "Mentor students and encourage good character",
      "Write lesson plans that fit the program’s goals",
    ],
    needs: [
      "At least 18 years old",
      "A high school diploma or equivalent",
      "Some districts prefer 48 college units or a para-educator certificate",
      "A year of working with youth is a plus",
    ],
    href: "/careers/team-leader",
  },
  {
    id: "program-manager",
    name: "Program Manager",
    type: "Full-time",
    pay: { amount: "$22 to $26", per: "an hour" },
    leads: { value: "6-20", label: "staff" },
    does: [
      "Run an after-school program for kindergarten through 6th grade",
      "Train and supervise a staff of 6 to 20",
      "Build enrichment in sports, the arts and STEM",
      "Stay in close touch with the principal, teachers and families",
    ],
    needs: [
      "48 college units or a para-educator certificate, depending on the district",
      "A year of working with youth is a plus",
      "A year of managing a team or youth program is a plus",
    ],
    href: "/careers/program-manager",
  },
  {
    id: "program-coordinator",
    name: "Program Coordinator",
    type: "Full-time",
    pay: { amount: "$70,000", per: "a year to start" },
    leads: { value: "10", label: "schools" },
    does: [
      "Coach and evaluate Program Managers",
      "Oversee staffing, budgets and quality across 10 schools",
      "Be the main contact for principals and the district",
      "Train Program Managers and Team Leaders",
    ],
    needs: [
      "48 college units or a para-educator certificate, depending on the district",
      "Two years of working with youth is a plus",
      "Two years in youth development or management is a plus",
      "Frequent travel from our South Natomas office to Elk Grove schools",
    ],
    href: "/careers/program-coordinator",
  },
];

export const careerPhotos = {
  /** Above the first step; tall. */
  teamLeader: { src: "/photos/v2/careers-team-leader.webp", alt: "A woman laughing with two children in a big basket", position: "50% 30%" },
  /** Above the second step; square. */
  manager: { src: "/photos/v2/careers-manager.webp", alt: "A smiling woman holding a notebook in front of a whiteboard", position: "50% 18%" },
  circle: { src: "/photos/v2/careers-circle.webp", alt: "Two staff sitting on the floor in a circle with a group of children", position: "50% 50%" },
  team: { src: "/photos/v2/careers-team.webp", alt: "Coworkers smiling around a table", position: "35% 50%" },
} satisfies Record<string, Photo>;

/** From the Team Leader job page. */
export const teamLeaderDay = [
  { name: "Homework help", body: "Sit down with students and get them unstuck." },
  { name: "Enrichment", body: "Lead projects and activities that help them grow." },
  { name: "Recreation", body: "Get everyone up, outside and moving." },
  { name: "Mentoring", body: "Be the person who notices how they’re doing." },
] as const;

export const values = [
  { name: "Excellence", body: "We’re always learning, growing and trying new things, so our community can thrive." },
  { name: "Caring", body: "Everyone deserves to feel valued, supported and uplifted." },
  { name: "Respect", body: "We honor the dignity, culture and perspective of every person we meet." },
  { name: "Community", body: "We bring families, schools, partners and neighbors together." },
  { name: "Teamwork", body: "Lasting change is never achieved alone." },
] as const;
