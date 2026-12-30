import { cx } from "@/components/ui";

/**
 * The mark from the Center's logo: a red seal with a thin white keyline around the character 心
 * ("heart"). Traced from public/brand/sccsc-logo.png because we only have a 475px PNG.
 * TODO(client): replace HEART with the path from the official vector logo.
 */
const HEART =
  "M71.1 82.8C70.6 82.8 69.5 82.7 68.9 82.7C64.6 82.7 60.6 82.2 55.3 81.2C49.2 80.0 41.0 73.5 36.1 66.0C32.8 61.0 30.1 54.6 29.0 49.2C28.6 47.5 29.2 46.0 30.3 46.0C31.2 46.0 31.8 46.8 32.6 49.2C33.7 52.4 36.3 57.4 38.3 60.5C42.8 67.3 47.4 70.4 54.6 71.5C55.4 71.6 56.8 71.9 57.7 72.0C62.9 73.0 67.6 73.0 69.6 72.0C71.9 70.8 72.2 68.7 70.9 63.2C70.1 59.8 70.2 56.7 71.0 56.3C71.8 55.9 72.2 56.4 74.3 61.0C75.5 63.6 77.3 66.7 78.8 69.0C79.6 70.4 80.1 71.0 81.7 72.9C82.7 74.0 83.3 75.5 83.4 77.1C83.8 80.7 82.6 82.4 79.5 82.9C78.6 83.0 72.4 83.0 71.1 82.8ZM17.7 69.6C16.0 68.8 14.1 62.8 14.3 58.9C14.5 57.0 15.3 53.5 16.0 52.0C17.4 49.0 17.5 48.6 17.6 45.6C17.6 43.6 17.7 42.9 17.8 42.5C18.3 41.0 19.4 40.8 20.0 41.9C20.3 42.5 20.5 43.4 20.9 46.0C21.7 51.1 21.8 52.1 22.2 56.9C22.5 61.4 21.9 65.1 20.5 68.0C19.8 69.5 18.7 70.1 17.7 69.6ZM50.3 42.9C49.4 42.7 48.9 42.0 47.6 39.4C44.6 33.5 42.5 25.9 42.7 21.0C42.7 19.3 43.2 18.5 44.2 18.5C45.3 18.5 45.8 19.3 47.8 23.5C49.6 27.2 50.7 28.0 52.6 26.6C54.2 25.5 55.4 25.8 55.6 27.2C55.7 27.9 55.4 29.1 54.3 31.5C54.2 31.8 53.9 32.7 53.6 33.6C53.1 35.4 53.1 35.4 52.8 38.7C52.7 39.6 52.6 40.6 52.5 40.9C52.2 42.4 51.3 43.2 50.3 42.9ZM82.6 40.7C82.0 40.4 81.2 39.5 79.3 37.2C77.9 35.4 76.1 33.2 73.9 30.5C70.7 26.6 69.7 23.9 71.1 22.6C72.2 21.6 74.2 22.1 77.3 24.1C83.2 28.0 85.8 31.0 85.8 34.3C85.8 35.2 85.6 37.7 85.5 38.5C85.2 40.4 84.0 41.4 82.6 40.7Z";

/** Just the character, in the current text color. */
export function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="14 14 72 72" aria-hidden className={cx("fill-current", className)}>
      <path d={HEART} />
    </svg>
  );
}

/** The whole seal. Decorative; the logo next to it already names the Center. */
export function Seal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <rect width="100" height="100" className="fill-brand-600" />
      <rect x="6.5" y="6.5" width="87" height="87" className="fill-none stroke-white" strokeWidth="1" />
      <path d={HEART} className="fill-white" />
    </svg>
  );
}
