import type { Metadata } from "next";
import { NOT_FOUND_BODY_CLASS, NOT_FOUND_HTML } from "./v4-not-found.generated";

export const metadata: Metadata = {
  title: "Page not found | Sacramento Chinese Community Service Center",
};

/**
 * Any address the site doesn't have gets this, with a 404: "page not found" in the live pages' v4 look (the same header,
 * footer, styles and scripts, built from the contact page by scripts/build-v4-not-found.ts). It's a whole page of its
 * own (Next's global-not-found), since the root layout carries the redesign's fonts and styles. The redesign's own
 * pages under /demo still use not-found.tsx when they don't find something (a job that's gone, say).
 */
export default function GlobalNotFound() {
  return (
    <html lang="en-US">
      <body className={NOT_FOUND_BODY_CLASS}>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: NOT_FOUND_HTML }} />
      </body>
    </html>
  );
}
