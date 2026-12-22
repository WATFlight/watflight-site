// About page content (Figma frame 262:80). Copy is transcribed from the approved frame; the only
// changes are the two owner-approved corrections ("designing", "unmanned") and "PCB" for "PBC".
// Nothing here is invented: the faculty advisor list is intentionally empty (see below).

import type { AssetSlotId } from "@/content/assets";

export type AboutAction = {
  label: string;
  href: string;
  variant: "light" | "dark" | "outline";
};

export const aboutHero = {
  /** One h1, set on two lines as in the frame. The lines are joined with a space for assistive technology. */
  titleLines: ["ABOUT", "WATFLIGHT"],
  // Source: Notion, Teamspace Home, "Our Mission" (read 2026-12-21), and the owner's brief ("research-focused").
  intro:
    "WATFlight is a research-focused student design team at the University of Waterloo, bringing together students from engineering, mathematics and other departments to advance sustainable aviation through aerial robotics research.",
  // The picture is illustrative (see `ABOUT-HERO` in content/assets.ts), and the alt text says so.
  imageAlt:
    "Illustrative image of a small carbon-fiber aircraft with an open avionics bay on a workbench, a hand adjusting its nose with a screwdriver beside electronics test equipment.",
};

export type JourneyStage = {
  /** Figma label: a year, or "TODAY". Dates are provisional (docs/rebuild-notes.md). */
  label: string;
  title: string;
  description: string;
};

export const journey = {
  // The SC cut draws lowercase as small caps, so the source text stays lowercase (as on Home).
  title: "our journey",
  // Source: Notion, Teamspace Home: the three sustainability pillars.
  intro:
    "Sustainability is at the core of our work, in three parts: environmental, economic and social sustainability in aviation.",
  stages: [
    { label: "2025", title: "Founded", description: "WATFlight is established at the University of Waterloo" },
    {
      label: "2025",
      title: "Early Development",
      description: "Initial aircraft designs, competitions and technical exploration",
    },
    {
      label: "2026",
      title: "Autonomous Aviation",
      description: "Shift towards autonomous aviation and sustainable flight systems",
    },
    {
      label: "TODAY",
      title: "Current Stage",
      description: "Continued development, testing, and expansion of the team.",
    },
  ] satisfies JourneyStage[],
};

export type TeamMember = {
  name: string;
  role: string;
  /** Portrait slot in content/assets.ts, with the alt text for that picture. */
  portrait: { slot: Extract<AssetSlotId, `ABOUT-TEAM-${string}`>; alt: string };
};

export const team = {
  /** Anchor target of the Home "Explore our teams" button (/about#leadership). */
  id: "leadership",
  title: "meet the team",
  // The five team leads, with the names, roles and photographs the owner supplied. The Figma comp drew four
  // empty portrait frames; Danica (Business Lead) is the fifth, on the same card. Hiram's picture is a cartoon
  // avatar the owner chose, not a photograph.
  members: [
    { name: "JACKIE", role: "Founder & Team Director", portrait: { slot: "ABOUT-TEAM-JACKIE", alt: "Portrait of Jackie" } },
    { name: "SHAOFU", role: "Founder & Mechanical Lead", portrait: { slot: "ABOUT-TEAM-SHAOFU", alt: "Portrait of Shaofu" } },
    {
      name: "HIRAM",
      role: "Electrical Lead",
      portrait: {
        slot: "ABOUT-TEAM-HIRAM",
        alt: "Hiram’s avatar: a cartoon of a grey bird in front of a yellow circle with a Chinese character",
      },
    },
    { name: "MANYA", role: "Software Lead", portrait: { slot: "ABOUT-TEAM-MANYA", alt: "Portrait of Manya" } },
    { name: "DANICA", role: "Business Lead", portrait: { slot: "ABOUT-TEAM-DANICA", alt: "Portrait of Danica" } },
  ] satisfies TeamMember[],
};

export type Subteam = {
  name: string;
  description: string;
  /** Exact Figma icon export; width and height are the file's own root size and are not overridden. */
  icon: { src: string; size: number };
  /**
   * Width of the description's text box in the frame (px, at 1440). It only matters from 1280px up,
   * where it reproduces the frame's line breaks; narrower cards wrap naturally.
   */
  descriptionMaxWidth: number;
};

export const subteams = {
  title: "SUBTEAM DISCIPLINES",
  items: [
    {
      name: "Mechanical",
      description: "Airframe, aerodynamics and fabrication: aerodynamic surfaces and lightweight structures.",
      icon: { src: "/images/about/subteam-mechanical-wrench.svg", size: 30 },
      descriptionMaxWidth: 352,
    },
    {
      name: "Electrical",
      // Subteam scopes: Notion, Teamspace Home, "Four Disciplines, One Aircraft" (read 2026-12-21).
      description: "Avionics, sensors and power systems: power distribution, wiring and flight-computer integration.",
      icon: { src: "/images/about/subteam-electrical-circuit-board.svg", size: 24 },
      descriptionMaxWidth: 379,
    },
    {
      name: "Software",
      description: "Weather intelligence, MAVLink and software-in-the-loop simulation, working toward autonomous thermal soaring.",
      icon: { src: "/images/about/subteam-software-code-brackets.svg", size: 22 },
      descriptionMaxWidth: 352,
    },
  ] satisfies Subteam[],
  // `hiddenLabel` is read by screen readers after the visible label ("Learn more about joining the team"), so the
  // link's purpose is clear out of context. The visible copy is unchanged.
  link: { label: "Learn more", href: "/join", hiddenLabel: "about joining the team" },
};

export type FacultyAdvisor = {
  name: string;
  department: string;
  institution: string;
  /** Optional portrait. Without one the frame's empty square is drawn (decorative). */
  image?: { src: string; alt: string };
};

/**
 * Faculty advisory. LAUNCH BLOCKER: the Figma frame shows "Dr. John Doe" and "Dr. Jane Doe", which
 * are placeholders. They must never be rendered, so the list is empty and `FacultyAdvisory` renders
 * nothing while it is. Add real, confirmed advisors here (name, department, institution, and a
 * portrait only if one is supplied) and the section appears with its rule and heading.
 */
export const facultyAdvisory = {
  title: "FACULTY ADVISORY",
  advisors: [] as readonly FacultyAdvisor[],
};

export const aboutCta = {
  id: "about-cta",
  title: "Explore what we’re building",
  description: "See the aircraft we are developing, or apply to join the team.",
  actions: [
    { label: "Explore projects", href: "/projects", variant: "dark" },
    { label: "Join WATFlight", href: "/join", variant: "outline" },
  ] satisfies AboutAction[],
};
