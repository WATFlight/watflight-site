// Typed content for the Home page (Figma frame 262:79).
//
// Copy follows the approved Home frame with the approved spelling and grammar fixes applied
// (what's, interdisciplinary, hands-on, low-emission, real-world). Decisions applied:
//  - the project card names the two development efforts, GV-00 and GV-01 (owner, 2026-12-21; see
//    content/projects.ts for what may be said about them);
//  - no coordinate block, no lorem ipsum, no "Project Name", no Sponsor Package button;
//  - the hero's top-right "PROJECT NAME / DESCRIPTION / EST. 2025" label is omitted (placeholder
//    text and an unverified date);
//  - no current development stage is identified.

import type { ButtonVariant } from "@/components/ui/button";
import { sponsorLogos } from "@/content/sponsors";

export type HomeAction = {
  label: string;
  href: string;
  variant: ButtonVariant;
};

export const hero = {
  title: "BUILDING THE FUTURE OF AEROSPACE",
  // Identity only (owner, 2026-12-21): the hero no longer describes a project. Source: Notion, Teamspace Home.
  intro: "WATFlight is a University of Waterloo student design team advancing sustainable aviation.",
  actions: [
    { label: "Join WATFlight", href: "/join", variant: "light" },
    { label: "Contact us", href: "/sponsorship#contact", variant: "dark" },
  ] satisfies HomeAction[],
  // Concept artwork (see `HOME-HERO` in content/assets.ts), not a photograph and not verified as the built
  // aircraft, and the alt text says so. The picture carries no markings.
  imageAlt:
    "Concept artwork: a dark grey unmanned aircraft with twin tail booms and a rear propeller flying over a mountain valley with winding lakes under a cloudy evening sky, with a thin route line across the terrain.",
};

export const mission = {
  title: "our mission",
  // Source: Notion, Teamspace Home, "Our Mission" (read 2026-12-21).
  body: "WATFlight brings together University of Waterloo students from engineering, mathematics and other departments to advance sustainable aviation through aerial robotics research. Every subteam works toward one goal: longer, smarter and more energy-efficient flight.",
  link: { label: "More about us", href: "/about" },
};

export const project = {
  title: "what we are building",
  cardTitle: "GV-00 and GV-01",
  cardBody:
    "Two separate UAV development efforts: GV-00, powered by a lithium battery, and GV-01, a fuel-cell electric aircraft.",
  action: { label: "Explore our projects", href: "/projects", variant: "light" } satisfies HomeAction,
  // The picture is illustrative (see `HOME-PROJECT` in content/assets.ts), and the alt text says so.
  imageAlt:
    "Illustrative image of a white high-wing unmanned aircraft with a carbon-fiber nose and a two-blade propeller, parked in a dark hangar.",
};

export type ProgressStage = {
  title: string;
  description: string;
};

export const progress = {
  label: "Development progress",
  // Titles and descriptions are verbatim from the Figma frame. No stage is marked as current.
  stages: [
    { title: "Concept", description: "Ideation, research and initial designs." },
    { title: "Development", description: "Detailed design, prototyping and testing" },
    { title: "Flight", description: "Expanded capabilities and new missions" },
  ] satisfies ProgressStage[],
};

/**
 * How one source image (`HOME-PROGRESS`) is cropped into each of the three decorative slots.
 * Values come from the Figma crop of layers 'image 11', 'image 13' and 'image 12'.
 */
export const progressCrops = [
  { slotHeight: 212, offsetTop: 0, widthPercent: 299.59, leftPercent: 0, opacity: 1 },
  { slotHeight: 212, offsetTop: 0, widthPercent: 299.59, leftPercent: -100, opacity: 0.58 },
  // The third slot is taller and sits 8.42px higher than the other two in Figma.
  { slotHeight: 228.84, offsetTop: -8.42, widthPercent: 303.78, leftPercent: -203.78, opacity: 0.6 },
] as const;

// The sponsor roster (types, its entries and their provenance) lives in content/sponsors.ts so the
// Home marquee and the Sponsorship page share one list. These re-exports keep existing imports working.
export type { SponsorEntry, SponsorImage, SponsorWordmark } from "@/content/sponsors";

/** Sponsors & partners marquee: the shared roster plus the marquee's own settings. */
export const sponsors = {
  title: "sponsors & partners",
  description: "Our sponsors, software supporters and partners.",
  logos: sponsorLogos,
  /** One accessible list plus (marqueeCopies - 1) inert, aria-hidden copies; the group is wider than any screen. */
  marqueeCopies: 3,
};

export const partner = {
  title: "partner with us",
  body: "Support a student team researching aerial robotics and more sustainable flight. Partner with WATFlight to invest in students, technology and hands-on engineering.",
  action: { label: "Explore sponsorship", href: "/sponsorship", variant: "light" } satisfies HomeAction,
  exchange: [
    {
      icon: "/images/icons/support.svg",
      iconWidth: 51,
      iconHeight: 35,
      title: "Your Support",
      description: "Partnership, funding, resources, expertise",
      descriptionMaxWidth: 214,
    },
    {
      icon: "/images/icons/airplane-departure.svg",
      iconWidth: 52,
      iconHeight: 34,
      title: "Student + Project Impact",
      description: "Innovation, skill development, real-world results",
      descriptionMaxWidth: 193,
    },
  ],
  arrow: { src: "/images/icons/arrow-right.svg", size: 35 },
};

export const joinBand = {
  id: "home-join",
  lead: "JOIN",
  // The supplied full logo, ink version for the cream band (see components/ui/logo.tsx for provenance).
  wordmarkSrc: "/images/brand/watflight-logo-dark.svg",
  wordmarkAlt: "WATFlight",
  subtitle: "BUILD THE FUTURE OF AEROSPACE.",
  description:
    "Join an interdisciplinary student team working on aerial robotics and sustainable aviation at the University of Waterloo.",
  actions: [
    { label: "Join WATFlight", href: "/join", variant: "dark" },
    { label: "Explore our teams", href: "/about#leadership", variant: "outline" },
  ] satisfies HomeAction[],
};
