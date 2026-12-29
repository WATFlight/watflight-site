// Shared sponsor, software-support and partner roster.
//
// The owner's sponsorship tracker is the source of truth: only organizations marked Active there appear, each
// under the tracker's support type (read 2026-12-29: 27 organizations). Recheck the tracker before editing. Each
// entry carries its accessible name, white-logo artwork and provenance, and Home and the Sponsorship page read
// this one list. Keep the inventory in docs/rebuild-notes.md ("Sponsor roster") in step with it.

/** Where a logo or name came from, for the inventory in docs/rebuild-notes.md. */
type SponsorSource =
  | { type: "figma"; layer: string }
  | { type: "official-site"; url: string }
  /** A logo file the team supplied themselves; the untouched file is kept as `sourceFile`. */
  | { type: "owner-supplied"; note: string }
  | { type: "none"; note: string };

/** The tracker's support type. Only "sponsor" may be presented as a sponsor. */
export type SponsorRelationship = "sponsor" | "software" | "partner";

type SponsorBase = {
  relationship: SponsorRelationship;
  /** Full organization name: the logo's alt text, or the visible wordmark text. */
  name: string;
  /** How the tracker names it. */
  listedAs: string;
  source: SponsorSource;
};

/** A white-on-transparent logo. The untouched source file sits next to `white/` (see `sourceFile`). */
export type SponsorImage = SponsorBase & {
  kind: "image";
  /**
   * Derived white artwork, see "Sponsor logo treatment" in docs/rebuild-notes.md. The one exception is the
   * "Made with Notion" badge, whose `src` is the supplied SVG itself (it is already white on black).
   */
  src: string;
  /** Untouched source asset in /public/images/home/sponsors. */
  sourceFile: string;
  /**
   * Short visible name shown in the logo's reserved slot while the image is loading or if it fails
   * (Geist on the black panel, same contrast as the permanent text wordmarks). The logo's `alt`
   * (the full `name`) stays the accessible name; this text is decorative and `aria-hidden`.
   */
  wordmark: string;
  /** Intrinsic size of `src`. */
  width: number;
  height: number;
  /**
   * Height in px at 768px and up (scaled to 80% below that), tuned per logo against its trimmed
   * aspect ratio so wordmarks and stacked marks carry a similar optical weight in the row.
   */
  displayHeight: number;
};

/**
 * Clean text-only wordmark for an organization whose official logo is pending: no graphic is used
 * unless the official identity is unambiguous and the asset is available from the organization.
 * The visible text is the accessible name, so it is announced exactly once.
 */
export type SponsorWordmark = SponsorBase & {
  kind: "text";
  /** Font size in px at 768px and up (scaled to 80% below that). */
  fontSize: number;
  /**
   * Width in px of the wordmark's box (scaled with the font on small screens): the width at which
   * the text wraps, and a fixed width, so the track's geometry never depends on which font has
   * loaded. A one-word wordmark gets its natural Geist width (HOMLab: 116.5px at 28px) plus a little.
   */
  maxWidth: number;
};

export type SponsorEntry = SponsorImage | SponsorWordmark;

const sponsorDir = "/images/home/sponsors/white";

/**
 * Grouped as sponsors, software support, then partners, in the tracker's order. Logos are one-colour white
 * versions of the untouched source files (luminance to alpha, or white fills for SVG sources); no CSS filter or
 * mask is applied. Organizations without a logo that can be shown sharply use a text wordmark.
 *
 * Fuel Cell Green Energy Lab and 20|20 Laboratory are one organization (confirmed by the owner), so the lab's
 * logo reads "20|20 Laboratory" and the accessible name carries both.
 */
export const sponsorLogos = [
  {
    kind: "image",
    relationship: "sponsor",
    name: "Multi-Scale Additive Manufacturing Lab (MSAM)",
    listedAs: "MSAM",
    src: `${sponsorDir}/msam.png`,
    sourceFile: "msam.png",
    wordmark: "MSAM",
    width: 392,
    height: 120,
    displayHeight: 40,
    source: { type: "figma", layer: "image 24 (319:339)" },
  },
  {
    kind: "image",
    relationship: "sponsor",
    // The supplied logo reads "MKS"; the list names the organization MKS Servo.
    name: "MKS Servo",
    listedAs: "MKS Servo",
    src: `${sponsorDir}/mks-servo.png`,
    sourceFile: "mks-servo.png",
    wordmark: "MKS Servo",
    width: 309,
    height: 63,
    displayHeight: 32,
    source: { type: "owner-supplied", note: "Attachment 6: white italic 'MKS' wordmark on a dark gray background." },
  },
  {
    kind: "image",
    relationship: "software",
    name: "Siemens",
    listedAs: "Siemens",
    src: `${sponsorDir}/siemens.png`,
    sourceFile: "siemens.png",
    wordmark: "Siemens",
    width: 573,
    height: 96,
    displayHeight: 28,
    source: { type: "owner-supplied", note: "Attachment 1: teal wordmark on a transparent background." },
  },
  {
    kind: "image",
    relationship: "software",
    name: "Kenesto",
    listedAs: "Kenesto",
    src: `${sponsorDir}/kenesto.png`,
    sourceFile: "kenesto.png",
    wordmark: "Kenesto",
    width: 371,
    height: 126,
    displayHeight: 42,
    source: { type: "figma", layer: "image 25 (319:342)" },
  },
  {
    kind: "image",
    relationship: "software",
    name: "Dassault Systèmes (SOLIDWORKS)",
    listedAs: "Dassault System (Solidworks)",
    src: `${sponsorDir}/dassault-systemes.png`,
    sourceFile: "dassault-systemes.svg",
    wordmark: "Dassault Syst\u00e8mes",
    width: 393,
    height: 120,
    displayHeight: 44,
    source: { type: "official-site", url: "https://menu.3ds.com/assets/img/logo/3ds-dark.svg" },
  },
  {
    kind: "image",
    relationship: "software",
    // The complete "Made with Notion" badge, not the plain Notion cube that stood here before.
    name: "Made with Notion",
    listedAs: "Notion",
    // The supplied SVG, used exactly as supplied (byte-identical, SHA-256 f1d022a3...78e7) and not a derived
    // white file: its artwork is already white (cube, wording and outline) on a black badge, so it needs no
    // conversion and no filter. A brightness/invert filter would turn the whole badge into a blank white
    // block. SVGs are served as they are (Next does not optimize them); the file has intrinsic 135x60.
    src: "/images/home/sponsors/made-with-notion-black.svg",
    sourceFile: "made-with-notion-black.svg",
    wordmark: "Made with Notion",
    width: 135,
    height: 60,
    // 60px: the file's own height, so the wording stays legible without outweighing the other logos.
    displayHeight: 60,
    source: {
      type: "owner-supplied",
      note: "Notion's official 'Made with Notion' badge, black version (made-with-notion-black.svg from the owner's 'Made for:with Notion badge 2' folder), copied unmodified.",
    },
  },
  {
    kind: "image",
    relationship: "software",
    name: "VibeFlow",
    listedAs: "VibeFlow",
    src: `${sponsorDir}/vibeflow.png`,
    sourceFile: "vibeflow.png",
    wordmark: "VibeFlow",
    width: 604,
    height: 120,
    displayHeight: 42,
    source: { type: "owner-supplied", note: "Attachment 5: red mark and light 'VibeFlow' wordmark on a dark navy background." },
  },
  {
    kind: "image",
    relationship: "software",
    name: "Ansys",
    listedAs: "Ansys",
    src: `${sponsorDir}/ansys.png`,
    sourceFile: "ansys-black-background.jpg",
    wordmark: "Ansys",
    width: 336,
    height: 108,
    displayHeight: 36,
    source: {
      type: "official-site",
      url: "https://www.ansys.com/content/dam/company/brand/logos/ansys-logos/ansys-logo-black-background.jpg",
    },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "Waterloo Institute for Sustainable Aeronautics (WISA)",
    listedAs: "Waterloo Institute for Sustainable Aeronautics (WISA)",
    src: `${sponsorDir}/wisa.png`,
    sourceFile: "wisa.png",
    wordmark: "WISA",
    width: 341,
    height: 127,
    displayHeight: 60,
    source: { type: "figma", layer: "image 18 (315:312)" },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "BoardRepo",
    listedAs: "BoardRepo",
    src: `${sponsorDir}/boardrepo.png`,
    sourceFile: "boardrepo.svg",
    wordmark: "BoardRepo",
    width: 595,
    height: 102,
    displayHeight: 34,
    source: { type: "official-site", url: "https://boardrepo.com/site/shared/lockup-horizontal-primary.svg" },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "Simantic",
    listedAs: "Simantic",
    src: `${sponsorDir}/simantic.png`,
    sourceFile: "simantic.png",
    wordmark: "Simantic",
    width: 300,
    height: 64,
    displayHeight: 32,
    source: { type: "figma", layer: "image 20 (319:321)" },
  },
  {
    kind: "text",
    relationship: "partner",
    name: "Waterloo Real-time Embedded Systems Lab",
    listedAs: "Waterloo Real-time Embedded Systems Lab",
    fontSize: 20,
    maxWidth: 240,
    source: {
      type: "none",
      note: "University of Waterloo ECE lab (RESL); its pages carry only the Waterloo Engineering wordmark, no lab logo.",
    },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "Microchip Technology",
    listedAs: "Microchip",
    src: `${sponsorDir}/microchip.png`,
    sourceFile: "microchip.png",
    wordmark: "Microchip",
    width: 313,
    height: 192,
    displayHeight: 64,
    source: { type: "figma", layer: "image 23 (319:333)" },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "Fuel Cell and Green Energy Lab — 20|20 Laboratory for Fuel Cell & Green Energy RD&D",
    listedAs: "Fuel Cell Green Energy Lab (same organization as 20|20 Laboratory, confirmed by the owner)",
    src: `${sponsorDir}/20-20-laboratory.png`,
    sourceFile: "20-20-laboratory.png",
    wordmark: "20|20 Laboratory",
    width: 197,
    height: 192,
    displayHeight: 64,
    source: { type: "figma", layer: "image 19 (319:318)" },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "AeroSoc, Waterloo Aviation and Aeronautics Society",
    listedAs: "AeroSoc",
    src: `${sponsorDir}/aerosoc.png`,
    sourceFile: "aerosoc.png",
    wordmark: "AeroSoc",
    width: 766,
    height: 138,
    displayHeight: 46,
    source: { type: "figma", layer: "image 22 (319:327)" },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "Psycraft",
    listedAs: "Psycraft",
    src: `${sponsorDir}/psycraft.png`,
    sourceFile: "psycraft.svg",
    wordmark: "Psycraft",
    width: 133,
    height: 168,
    displayHeight: 68,
    source: { type: "official-site", url: "https://psycraft.ca/logo.svg" },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "University of Waterloo",
    listedAs: "University of Waterloo",
    src: `${sponsorDir}/university-of-waterloo.png`,
    sourceFile: "university-of-waterloo.png",
    wordmark: "University of Waterloo",
    width: 559,
    height: 132,
    displayHeight: 44,
    source: { type: "figma", layer: "image 16 (315:297)" },
  },
  {
    kind: "text",
    relationship: "partner",
    name: "HOMLab",
    listedAs: "HOMLab",
    fontSize: 28,
    maxWidth: 118,
    source: { type: "none", note: "Organization not identifiable from the name alone; no official logo verified." },
  },
  {
    kind: "text",
    relationship: "partner",
    name: "Waterloo Computational Fluid Dynamics Engineering Consulting",
    listedAs: "Waterloo Computational Fluid Dynamics Engineering Consulting",
    fontSize: 18,
    maxWidth: 260,
    source: { type: "none", note: "No official website or logo found." },
  },
  {
    kind: "text",
    relationship: "partner",
    name: "Composites Research Group",
    listedAs: "Composites Research Group",
    fontSize: 22,
    maxWidth: 190,
    source: { type: "none", note: "University of Waterloo group. The only official logo found is 47px tall, too small to show sharply." },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "Fluid Mechanics Research Lab",
    listedAs: "Fluid Mechanics Research Lab",
    src: `${sponsorDir}/fluid-mechanics-research-lab.png`,
    sourceFile: "fluid-mechanics-research-lab.png",
    wordmark: "FMRL",
    width: 801,
    height: 108,
    displayHeight: 36,
    source: { type: "official-site", url: "https://uwaterloo.ca/mechanical-mechatronics-engineering/sites/default/files/uploads/images/fmrl_logo_blue.png" },
  },
  {
    kind: "text",
    relationship: "partner",
    name: "Xometry",
    listedAs: "Xometry",
    fontSize: 28,
    maxWidth: 128,
    source: { type: "none", note: "Official logo pending: the company sites tried refused the request." },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "Colony (YC F26)",
    listedAs: "Colony (YC F26)",
    src: `${sponsorDir}/colony.png`,
    sourceFile: "colony.png",
    wordmark: "Colony",
    width: 394,
    height: 132,
    displayHeight: 44,
    source: { type: "owner-supplied", note: "Attachment 4: white 'Colony' wordmark in its own white frame on black." },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "FibreSeek",
    listedAs: "FibreSeek",
    src: `${sponsorDir}/fibreseek.png`,
    sourceFile: "fibreseek.svg",
    wordmark: "FibreSeek",
    width: 484,
    height: 108,
    displayHeight: 36,
    source: { type: "official-site", url: "https://www.fibreseek3d.com/images/logo.svg" },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "T-MOTOR",
    listedAs: "T-motor",
    src: `${sponsorDir}/t-motor.png`,
    sourceFile: "t-motor.svg",
    wordmark: "T-MOTOR",
    width: 581,
    height: 120,
    displayHeight: 40,
    source: { type: "official-site", url: "https://uav-en.tmotor.com/svg/symbol-defs.svg#logo" },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "RoboHub",
    listedAs: "RoboHub",
    src: `${sponsorDir}/robohub.png`,
    sourceFile: "robohub.png",
    wordmark: "RoboHub",
    width: 407,
    height: 164,
    displayHeight: 54,
    source: { type: "owner-supplied", note: "Attachment 7: robot-head mark and 'ROBOHUB' wordmark in purple and gray on white." },
  },
  {
    kind: "image",
    relationship: "partner",
    name: "General Aviation",
    listedAs: "General Aviation",
    src: `${sponsorDir}/general-aviation.png`,
    sourceFile: "general-aviation.svg",
    wordmark: "General Aviation",
    width: 441,
    height: 114,
    displayHeight: 46,
    source: { type: "official-site", url: "https://www.generalaviation.com/ (inline header SVG)" },
  },
] satisfies SponsorEntry[];

/** The entries of one support type, in roster order. */
export function sponsorsBy(relationship: SponsorRelationship): readonly SponsorEntry[] {
  return sponsorLogos.filter((entry) => entry.relationship === relationship);
}

// ---------------------------------------------------------------------------------------------------------
// Two-row partner marquee (Sponsorship page). The rows are an explicit, stored assignment so they cannot
// reshuffle when the roster order or logo sizes are tuned. `startOffset` is the fraction of one loop the row
// starts through, so the two rows never line up into columns.
// ---------------------------------------------------------------------------------------------------------
export const sponsorRowAssignment = [
  {
    startOffset: 0,
    names: [
      "Waterloo Institute for Sustainable Aeronautics (WISA)",
      "Simantic",
      "Microchip Technology",
      "AeroSoc, Waterloo Aviation and Aeronautics Society",
      "University of Waterloo",
      "Waterloo Computational Fluid Dynamics Engineering Consulting",
      "Fluid Mechanics Research Lab",
      "Colony (YC F26)",
      "T-MOTOR",
      "General Aviation",
    ],
  },
  {
    startOffset: 0.4,
    names: [
      "BoardRepo",
      "Waterloo Real-time Embedded Systems Lab",
      "Fuel Cell and Green Energy Lab — 20|20 Laboratory for Fuel Cell & Green Energy RD&D",
      "Psycraft",
      "HOMLab",
      "Composites Research Group",
      "Xometry",
      "FibreSeek",
      "RoboHub",
    ],
  },
] as const;

export type SponsorMarqueeRow = { entries: readonly SponsorEntry[]; startOffset: number };

/**
 * The two rows resolved to roster entries. Throws while the module loads (so the build fails) if a name is
 * unknown or listed twice, or if any partner is left out: every partner must be in exactly one row.
 */
export const sponsorMarqueeRows: readonly SponsorMarqueeRow[] = (() => {
  const remaining = new Map<string, SponsorEntry>(sponsorsBy("partner").map((entry) => [entry.name, entry]));
  const rows = sponsorRowAssignment.map(({ names, startOffset }) => ({
    startOffset,
    entries: names.map((name) => {
      const entry = remaining.get(name);
      if (!entry) throw new Error(`Sponsor row assignment: "${name}" is unknown or assigned to more than one row.`);
      remaining.delete(name);
      return entry;
    }),
  }));
  if (remaining.size > 0) {
    throw new Error(`Sponsor row assignment: not assigned to a row: ${[...remaining.keys()].join("; ")}`);
  }
  return rows;
})();
