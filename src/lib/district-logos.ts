import type { DistrictId } from "@/content/site";

/**
 * The four districts' logos, animated: each is one picture, cut into pieces that move on their own.
 *
 * Copied from the sccsc-training repo (src/lib/districts.ts), where the cut lines and timings come from the Program
 * Manager onboarding video. Elk Grove's picture is the full art. The other three are small stand-ins cut from the
 * video; sharper originals can replace them at the same paths (keep the same proportions, or re-cut).
 *
 * Times are in seconds from when the logo starts. Distances are in the picture's own units.
 */
type Box = [left: number, top: number, right: number, bottom: number];

export type Piece = {
  /** The part of the picture this piece shows. Several boxes make one piece that moves together. */
  boxes: Box[];
  /** The boxes are ellipses, not rectangles. */
  round?: boolean;
  motion:
    | "rise" // fades in, coming up from below
    | "from-left"
    | "from-right"
    | "pop" // scales up past full size, then settles
    | "spin-pop" // the same, turning as it comes
    | "wipe-right" // revealed from left to right
    | "wipe-down" // revealed from top to bottom
    | "grow-x"; // stretches out from its middle
  at: number;
  for: number;
  /** How far it travels, for the motions that slide. */
  by?: number;
  /** How far it turns, in degrees, for spin-pop. */
  turn?: number;
  /** The size it overshoots to, for pop and spin-pop (1.14 = 114%). */
  peak?: number;
  /** The point it scales and turns around, when that isn't its own middle. */
  origin?: [number, number];
};

export type DistrictLogoArt = {
  src: string;
  width: number;
  height: number;
  /** The part of the picture with the logo in it, without the blank margin: left, top, width, height. */
  view: [number, number, number, number];
  pieces: Piece[];
};

// The three small logos were 350 x 350 in the video, shown at 108% in a card; the stand-ins are that card, 356 x 246.
// So a point (x, y) of the video's logo is at (178 + (x - 175) * 1.08, 123 + (y - 175) * 1.08) here.
const X = (x: number) => Math.min(356, Math.max(0, 178 + (x - 175) * 1.08));
const Y = (y: number) => Math.min(246, Math.max(0, 123 + (y - 175) * 1.08));
const box = (l: number, t: number, r: number, b: number): Box => [X(l), Y(t), X(r), Y(b)];

const NATOMAS_LETTERS = [0, 78, 115, 144.5, 190, 248.5, 285.5, 350];
// The trail's tail comes down to just over the first a, lower than the tops of the N and the t beside it. On the
// stand-in the a begins at row 95; what is over it there belongs to the trail, or the tail rises with the a like an
// accent before the trail is drawn.
const NATOMAS_A_TOP = 95;

// Twin Rivers was 1358 x 517 in the video, shown at 24%: on the stand-in its art sits inside this box.
const TR: Box = [15.04, 60.96, 340.96, 185.04];
// Its three cut lines are measured on the stand-in itself, each in the middle of the blank band between two parts.
// The video's own numbers don't carry over closely enough here: there is one blank row between "TwinRivers" and the
// small line under it, and the line carried over (122.4) fell inside the small text, so the top edge of
// "UNIFIED SCHOOL DISTRICT" slid in with the words above it. If a sharper picture replaces the stand-in, measure these
// again.
const TR_WORDS = 154.5; // between the n of "Twin" and the R of "Rivers": blank from 152 to 157
const TR_UNDER = 120.5; // under "TwinRivers", over the small line: row 120 is the only blank one
const TR_WAVES = 138.5; // under the small line, over the waves: blank from 135 to 142

// Elk Grove's art was 2115 x 566 in the video; this copy of it is 1999 x 535.
const E = 1999 / 2115;

export const districtLogos: Record<DistrictId, DistrictLogoArt> = {
  egusd: {
    src: "/brand/districts/egusd.png",
    width: 1999,
    height: 535,
    view: [0, 0, 1999, 535],
    // The name fades up, then the five circles E-G-U-S-D pop and spin in, one after another.
    pieces: [
      { boxes: [[0, 0, 1999, 160 * E]], motion: "rise", at: 0, for: 0.55, by: 90 * E },
      ...[198.5, 626.5, 1054, 1476.5, 1899.5].map(
        (cx, i): Piece => ({
          boxes: [[(cx - 206) * E, (379 - 193) * E, (cx + 206) * E, 535]],
          round: true,
          motion: "spin-pop",
          at: 0.25 + i * 0.11,
          for: 0.55,
          turn: -120,
          peak: 1.14,
          origin: [cx * E, 379 * E],
        }),
      ),
    ],
  },
  nusd: {
    src: "/brand/districts/natomas.png",
    width: 356,
    height: 246,
    view: [24, 44, 308, 159],
    // "Natomas" rises letter by letter, the trail is drawn to the star, the star pops, then the lines under it follow.
    pieces: [
      ...NATOMAS_LETTERS.slice(0, -1).map((l, i): Piece => {
        const [left, top, right, bottom] = box(l, 140, NATOMAS_LETTERS[i + 1], 186);
        return { boxes: [[left, i === 1 ? NATOMAS_A_TOP : top, right, bottom]], motion: "rise", at: i * 0.06, for: 0.5, by: 26 };
      }),
      { boxes: [box(0, 0, 243, 140), [X(78), Y(140), X(115), NATOMAS_A_TOP]], motion: "wipe-right", at: 0.35, for: 0.7 },
      { boxes: [box(243, 0, 350, 140)], motion: "spin-pop", at: 0.95, for: 0.55, turn: -144, peak: 1.35, origin: [X(257.5), Y(115.5)] },
      { boxes: [box(0, 186, 350, 217)], motion: "rise", at: 0.45, for: 0.5, by: 13 },
      { boxes: [box(0, 217, 350, 226)], motion: "grow-x", at: 0.6, for: 0.5 },
      { boxes: [box(0, 226, 350, 350)], motion: "rise", at: 0.8, for: 0.5, by: 11 },
    ],
  },
  scusd: {
    src: "/brand/districts/scusd.png",
    width: 356,
    height: 246,
    view: [20, 60, 317, 127],
    // The apple's outline is drawn from the top down, its leaves pop, and the name comes in from the right.
    pieces: [
      { boxes: [box(0, 146, 52, 350), box(52, 160, 64, 350), box(64, 215, 140, 350)], motion: "wipe-down", at: 0, for: 0.7 },
      { boxes: [box(52, 0, 140, 160), box(0, 0, 52, 146)], motion: "spin-pop", at: 0.55, for: 0.5, turn: -30, peak: 1.12, origin: [X(81), Y(151)] },
      { boxes: [box(64, 160, 350, 199), box(140, 0, 350, 160)], motion: "from-right", at: 0.25, for: 0.6, by: 28 },
      { boxes: [box(64, 199, 350, 215), box(140, 215, 350, 350)], motion: "rise", at: 0.5, for: 0.5, by: 11 },
    ],
  },
  trusd: {
    src: "/brand/districts/trusd.png",
    width: 356,
    height: 246,
    view: [19, 63, 317, 120],
    // "Twin" and "Rivers" slide together, the line under them rises, and the waves flow in from the left.
    pieces: [
      { boxes: [[TR[0], TR[1], TR_WORDS, TR_UNDER]], motion: "from-left", at: 0, for: 0.65, by: 22 },
      { boxes: [[TR_WORDS, TR[1], TR[2], TR_UNDER]], motion: "from-right", at: 0.12, for: 0.65, by: 22 },
      { boxes: [[TR[0], TR_UNDER, TR[2], TR_WAVES]], motion: "rise", at: 0.45, for: 0.55, by: 6 },
      { boxes: [[TR[0], TR_WAVES, TR[2], TR[3]]], motion: "wipe-right", at: 0.5, for: 0.9 },
    ],
  },
};
