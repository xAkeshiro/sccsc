/** Copy and photos for the v2 contact page (/v2/contact). The phone, emails, address and hours are the live site's. */
import type { Photo } from "./v2";
import { org } from "./site";

export type Greeting = { word: string; lang: string; language: string };

/**
 * "Hello" in the languages spoken most in Sacramento City Unified homes besides English, from its 2022-23 English Learner
 * Master Plan, and then in English. The headline says them in this order, and each one adds its square.
 *
 * TODO(client): these don't say that staff speak the languages. If callers can get help in any of them, say so on the page.
 */
export const greetings: Greeting[] = [
  { word: "hola", lang: "es", language: "Spanish" },
  { word: "nyob zoo", lang: "hmn", language: "Hmong" },
  { word: "你好", lang: "zh", language: "Chinese" },
  { word: "здравствуйте", lang: "ru", language: "Russian" },
  { word: "xin chào", lang: "vi", language: "Vietnamese" },
  { word: "hello", lang: "en", language: "English" },
];

export const contactPhoto: Photo = {
  src: "/photos/v2/contact-hello.webp",
  alt: "Children in a classroom with both arms in the air",
};

/** What a message can be about, and who gets it. The live site gives careers@ as the Center's main address. */
export const topics = [
  { name: "A program for my child", to: org.emails.careers },
  { name: "Youth Workforce", to: org.emails.careers },
  { name: "Working here", to: org.emails.careers },
  { name: "Volunteering", to: org.emails.volunteers },
  { name: "Partnering with the Center", to: org.emails.careers },
  { name: "Something else", to: org.emails.careers },
] as const;

const query = encodeURIComponent("1760 Creekside Oaks Dr #200, Sacramento, CA 95833");
export const map = {
  embed: `https://maps.google.com/maps?q=${query}&z=14&output=embed`,
  /** The live site's own link. */
  link: "https://maps.app.goo.gl/NSrvfDCSUSQ9wuA7A",
};
