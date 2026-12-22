// Asset-slot registry.
//
// Every image slot measured in the approved Figma frames gets an id here. `path` stays `null`
// until an exact, approved asset exists in `public/`. `MediaFrame` renders an empty framed slot
// for `null` entries, so a missing image can never be silently replaced by unrelated photography.
// The `null` entries in this file are the machine-checkable missing-asset list.
//
// Sponsorship's two photographs, Join's five and News's three are listed below as crops of the owner's
// exports of their flattened bodies.

export type AssetSlot = {
  /** Public path (for example `/images/home/hero-uav-valley-concept.png`), or `null` while the asset is missing. */
  path: string | null;
  /** Aspect-ratio basis: the slot size in the 1440px Figma frame (or the source size where noted). */
  width: number;
  height: number;
  note?: string;
};

const slot = (width: number, height: number, path: string | null, note?: string): AssetSlot => ({
  path,
  width,
  height,
  note,
});

export const assetSlots = {
  // Home 262:79
  "HOME-HERO": slot(
    1672,
    941,
    "/images/home/hero-uav-valley-concept.png",
    "CONCEPT ARTWORK (team-supplied 2026-12-21, home-hero-expanded-concept.png, copied unmodified): a dark grey twin-boom pusher-propeller UAV over a mountain valley with lakes under a cloudy evening sky, a thin route line and node, and a teal terrain mesh at the left. Native size 1672x941, 8-bit RGB PNG, no markings. Not verified as the built or an approved aircraft, so the alt text calls it concept artwork. Drawn with object-fit: cover, anchored right (home-hero.tsx), full width up to 1920 CSS px, so on a 1x display it is enlarged only in windows wider than 1672px (1.15x at 1920) or tall enough to crop its sides (at most about 1.15x). On 2x displays it is enlarged about 1.8x at 1440 and 2.3x at 1920 and looks soft: a crisp 2x hero needs an original of this exact picture about 3344px wide (3840x2160 recommended).",
  ),
  "HOME-GLOBE": slot(993, 397, "/images/home/earth-horizon.png", "Layer 'GLOBE'. Top and left fades are applied in CSS."),
  "HOME-PROJECT": slot(
    760,
    332,
    "/images/home/home-project-aircraft-hangar.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack, 2026-12-04): not a photograph of the team or of a WATFlight aircraft, and not project documentation. home-project-aircraft.png (1672x941), crop x=0 y=60 w=1672 h=836 (the frame is 2.29:1, 2.0:1 at 1280px), JPEG q88. Shown with object-position 50% 47% so the tail and the nose wheel stay in every frame. Replaces the soft 692x290 Figma screenshot (with its unverified baked-in spec figures).",
  ),
  "HOME-PROGRESS": slot(
    2172,
    724,
    "/images/home/development-progress-blueprints.png",
    "Layer 'image 11': one source image, cropped three ways in the development-progress row. Size is the source size.",
  ),

  // About Us 262:80
  // "Meet the team" portraits, supplied by the owner. They are only cropped to 4:5 (and scaled down where the
  // source is larger): never upscaled, retouched or regenerated. Hiram's is the illustrated avatar the owner chose.
  "ABOUT-TEAM-JACKIE": slot(800, 1000, "/images/about/team-lead-jackie.jpg", "Jackie.jpg (2160x3240), crop x=241 y=0 w=1674 h=2093, scaled to 800x1000, JPEG q90."),
  "ABOUT-TEAM-SHAOFU": slot(520, 650, "/images/about/team-lead-shaofu.jpg", "Shaofu.jpg (1067x1067), crop x=285 y=152 w=520 h=650 at native size, JPEG q90."),
  "ABOUT-TEAM-HIRAM": slot(783, 979, "/images/about/team-lead-hiram-avatar.jpg", "Hiram.jpg (980x979), a cartoon bird used as Hiram's avatar by the owner's choice, crop x=110 y=0 w=783 h=979 at native size, JPEG q90."),
  "ABOUT-TEAM-MANYA": slot(560, 700, "/images/about/team-lead-manya.jpg", "Manya.png (800x800), crop x=125 y=11 w=560 h=700 at native size, JPEG q90."),
  "ABOUT-TEAM-DANICA": slot(800, 1000, "/images/about/team-lead-danica.jpg", "danica.jpg (1202x1681), crop x=0 y=95 w=1190 h=1488 (the last 12 columns, a dark scan edge, are left out), scaled to 800x1000, JPEG q90."),
  "ABOUT-HERO": slot(
    729,
    397,
    "/images/about/about-hero-workbench-aircraft.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack 2, 2026-12-04): not a photograph of team members, of a WATFlight aircraft or of completed work. about-hero-workshop.png (1774x887), crop x=145 y=0 w=1629 h=887 (1.836:1, the frame's ratio; the dark left side goes, the subject at the right stays), JPEG q88. The left-to-black gradient (black to transparent at 71.154%) is applied in CSS. Replaces the Figma 'Rectangle 39' picture with a garbled shirt logo.",
  ),

  // Current Project 333:496
  "PROJ-HERO": slot(
    2172,
    724,
    "/images/projects/uav-model-concept.png",
    "CONCEPT ARTWORK (team-supplied 2026-12-21, uav-model-dark-concept.png, copied unmodified): the same twin-boom pusher-propeller UAV design on its own, no scene. Native size 2172x724 (3:1), 8-bit RGB PNG with a near-black ground (levels 0 to 4) that is not exactly the page's #050505; project-hero.tsx composites it with mix-blend-mode: lighten so the ground becomes the page colour and no rectangle shows. Do not use uav-isolated-model-draft.png (its transparent edges have artefacts). Not verified as the built or an approved aircraft. Shown up to 1312 CSS px wide, so it is crisp at 1x and about 1.2x enlarged at that width on 2x displays.",
  ),
  "PROJ-COMP-1": slot(
    161,
    62,
    "/images/projects/component-propulsion-system.png",
    "Layer 'image 28' (114x44 PNG), the render beside 'Hydrogen-Electric Propulsion System'.",
  ),
  "PROJ-COMP-2": slot(
    165,
    68,
    "/images/projects/component-aircraft-power-system.png",
    "Layer 'image 29' (116x48 PNG), the render beside 'Aircraft Power System'.",
  ),
  "PROJ-COMP-3": slot(
    159,
    64,
    "/images/projects/component-flight-control-stack.png",
    "Layer 'image 30' (112x45 PNG), the render beside 'Flight Control Stack'.",
  ),
  "PROJ-COMP-4": slot(
    181,
    68,
    "/images/projects/component-uav-platform.png",
    "CONCEPT ARTWORK: a 362x136 (2x) reduction of the standalone UAV model (see PROJ-HERO): the whole aircraft (source x=60 y=70 w=2064 h=548) scaled uniformly to 354 wide and centred on #050505. Replaces Figma layer 'image 31', a small render of an earlier, different aircraft. The three other component renders are unchanged.",
  ),
  // The roadmap's four illustrations: original SVG artwork (vector paths and strokes, no embedded raster, no
  // external resource), redrawn as crisp, scalable replacements for the four blurry raster crops that the
  // first live-text version used. The crops of the frame's single roadmap raster ('Screenshot 2026-10-30 at
  // 9.24.24 PM 1', 1630x398, since removed from the project) served only as visual references for silhouette,
  // composition, angle, colour and density; nothing was auto-traced. They are stylistic illustrations, not
  // engineering models. Slot size = the SVG's viewBox (the crops' own sizes, so the layout is unchanged).
  "PROJ-ROADMAP-1": slot(
    326,
    172,
    "/images/projects/roadmap-concept.svg",
    "SVG redraw of the Concept picture: a blue blueprint-style aircraft with dimension lines. Transparent background.",
  ),
  "PROJ-ROADMAP-2": slot(
    330,
    157,
    "/images/projects/roadmap-simulation.svg",
    "SVG redraw of the Simulation picture: an aircraft with a tall tail fin among aerodynamic flow lines. Transparent background.",
  ),
  "PROJ-ROADMAP-3": slot(
    308,
    176,
    "/images/projects/roadmap-integration.svg",
    "SVG redraw of the Integration picture: an exploded view with two wing panels around a row of generic components. Transparent background.",
  ),
  "PROJ-ROADMAP-4": slot(
    335,
    125,
    "/images/projects/roadmap-flight.svg",
    "SVG redraw of the Flight picture: a finished aircraft with swept wings and two propellers. Transparent background.",
  ),
  "PROJ-GALLERY-1": slot(
    440,
    158,
    "/images/projects/gallery-airframe-workbench.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack, 2026-12-04): not a photograph of the team or of a WATFlight aircraft, and not project documentation. projects-gallery-airframe.png (1672x941), crop x=0 y=100 w=1672 h=713 (2.35:1, the tablet frame), JPEG q88. The 2.79:1 desktop and phone frames show it at object-position 50% 4%, which keeps the fin tip and the nose cone.",
  ),
  "PROJ-GALLERY-2": slot(
    441,
    188,
    "/images/projects/gallery-systems-whiteboard-sketch.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack, 2026-12-04): not a photograph of the team or of a WATFlight aircraft, and not project documentation. projects-gallery-systems.png (1672x941), crop x=0 y=30 w=1672 h=713 (2.35:1, the frame's own ratio), JPEG q88. The whiteboard holds only sketches and empty boxes: no text or figures.",
  ),
  "PROJ-GALLERY-3": slot(
    428,
    353,
    "/images/projects/gallery-software-workstation.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack, 2026-12-04): not a photograph of the team or of a WATFlight aircraft, and not project documentation. projects-gallery-software.png (1672x941), crop x=30 y=0 w=1141 h=941 (1.21:1, the frame's own ratio), JPEG q88. The screens show placeholder interface bars, no readable text.",
  ),
  "PROJ-GALLERY-4": slot(
    425,
    353,
    "/images/projects/gallery-runway-aircraft.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack, 2026-12-04): not a photograph of the team or of a WATFlight aircraft, and not project documentation. projects-gallery-runway.png (1672x941), crop x=300 y=0 w=1133 h=941 (1.2:1, the frame's own ratio; the wing tips run past the edges), JPEG q88.",
  ),

  // Sponsorship 340:771. The frame's body is one flattened, AI-generated raster ('image 34'), so these
  // two are CROPS of the owner's 3x PNG export of the frame (4320x9573), not Figma layers. Both pictures
  // are illustrative and their provenance is unverified (docs/rebuild-notes.md, "Sponsorship page").
  "SPONSORSHIP-HERO": slot(
    644,
    468,
    "/images/sponsorship/sponsorship-hero-silver-aircraft.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack, 2026-12-04): not a photograph of the team or of a WATFlight aircraft, and not project documentation. sponsorship-hero-aircraft.png (1536x1024), crop x=100 y=0 w=1409 h=1024 (1.376:1, the bracket rectangle's ratio, 644x468 in the 1440px frame), JPEG q88. Replaces the soft crop of the frame export with garbled fuselage lettering.",
  ),
  "SPONSORSHIP-WAYS": slot(
    546,
    562,
    "/images/sponsorship/sponsorship-ways-wing-check.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack, 2026-12-04): not a photograph of the team or of a WATFlight aircraft, and not project documentation. sponsorship-wing-inspection.png (1199x1312), crop x=0 y=30 w=1199 h=1234 (0.97:1, the bracket rectangle's ratio, 546x562 in the 1440px frame), JPEG q88. Replaces the soft crop with a garbled jacket logo.",
  ),
  // Join the Team 344:1128. All five pictures are owner-supplied illustrative candidates (2026-12-04), cropped to
  // the frames the design draws (its blue frames and gridlines are rebuilt in CSS). All are illustrative
  // (docs/rebuild-notes.md, "Join the Team page").
  "JOIN-HERO": slot(
    1400,
    994,
    "/images/join/join-hero-wing-build.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack 2, 2026-12-04): not a photograph of team members, of a WATFlight aircraft or of completed work. join-hero-workshop.png (1484x1060), crop x=0 y=3 w=1484 h=1054 (1.408:1, the frame's ratio), JPEG q88. Replaces the soft crop with garbled hoodie lettering.",
  ),
  "JOIN-SUBTEAM-1": slot(
    840,
    504,
    "/images/join/join-subteam-mechanical-wing-ribs.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack 2, 2026-12-04): not a photograph of team members, of a WATFlight aircraft or of completed work. join-subteam-mechanical.png (1619x971, already the frame's 5:3), full frame, JPEG q88. The frame is 727px wide on a 767px screen, so the full width is kept for 2x screens. Replaces the soft, unidentifiable carbon object.",
  ),
  "JOIN-SUBTEAM-2": slot(
    840,
    504,
    "/images/join/join-subteam-electrical-power-board.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack 2, 2026-12-04): not a photograph of team members, of a WATFlight aircraft or of completed work. join-subteam-electrical.png (1619x971, 5:3), full frame, JPEG q88. Replaces the soft wiring close-up.",
  ),
  "JOIN-SUBTEAM-3": slot(
    840,
    504,
    "/images/join/join-subteam-software-workstation.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack 2, 2026-12-04): not a photograph of team members, of a WATFlight aircraft or of completed work. join-subteam-software.png (1619x971, 5:3), full frame, JPEG q88. The screens show coloured blocks and a path, no text. Replaces the soft picture with an implausible X-shaped aircraft and garbled code.",
  ),
  "JOIN-CTA": slot(
    1700,
    604,
    "/images/join/join-cta-wing-detail.jpg",
    "ILLUSTRATIVE (owner-supplied revised candidate, 2026-12-04): not a photograph of team members, of a WATFlight aircraft or of completed work. join-cta-wing-detail.png (2098x749), crop x=0 y=2 w=2098 h=745 (2.816:1, the frame's ratio), JPEG q88: a close wing-root and fuselage view with no landing gear. Replaces the soft crop of the frame export with garbled fuselage lettering; an earlier candidate was rejected for impossible gear geometry.",
  ),
  // News & Blog 344:1129. All three pictures are owner-supplied illustrative candidates (2026-12-04). They are
  // illustrative, not records of the stories (docs/rebuild-notes.md, "News & Blog page"). The slot sizes stay the
  // frames' ratios: the files are 16:9 and are cover-cropped into the cards.
  "NEWS-FEATURED": slot(
    1400,
    1223,
    "/images/news/news-featured-test-stand.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack 2, 2026-12-04): not a photograph of team members, of a WATFlight aircraft or of completed work. news-featured-simulation.png (1672x941), full frame, JPEG q88: the 16:9 article figure shows all of it and the 1.145:1 featured card shows the centred 1077px (the whole fuselage and tail). Because the card cover-crops by height, its `sizes` asks for about 1.55x the card width. Replaces the earlier crop of the frame export, which was: crop x=2102 y=522 w=1887 h=1648 of the 3x export (70px to 105px inside the design's frame outline, which also puts the four baked-in corner brackets outside the crop), resized to 1400x1223, JPEG q86. The export has a faint white overlay line (about 7% opacity, 5 to 10px wide at 3x) across the picture at x=3065 to 3074; it was subtracted from those ten columns (p = (p - 255a) / (1 - a), a = 0.016 to 0.071 per column, measured against the neighbouring columns) so the crop has no line, and no other pixel was changed. Soft (the export upscales a lower-resolution raster).",
  ),
  "NEWS-UPDATE-1": slot(
    1200,
    649,
    "/images/news/news-update-prototype-unfinished.jpg",
    "ILLUSTRATIVE (owner-supplied revised candidate, 2026-12-04): not a photograph of team members, of a WATFlight aircraft or of completed work. news-update-prototype-unfinished.png (1672x941), full frame, JPEG q88: an unfinished airframe with no propeller. The 16:9 article figure shows all of it and the 1.85:1 card trims about 37px of height. Replaces the soft crop of the frame export; an earlier candidate was rejected because its propeller would strike the tail boom.",
  ),
  "NEWS-UPDATE-2": slot(
    1200,
    649,
    "/images/news/news-update-power-board.jpg",
    "ILLUSTRATIVE (owner-supplied candidate pack 2, 2026-12-04): not a photograph of team members, of a WATFlight aircraft or of completed work. news-update-power-distribution.png (1672x941), full frame, JPEG q88: the 16:9 article figure shows all of it and the 1.85:1 card trims about 37px of height. No readable markings. Replaces the soft close-up.",
  ),
} satisfies Record<string, AssetSlot>;

export type AssetSlotId = keyof typeof assetSlots;
