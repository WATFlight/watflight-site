// Shared site content for the Figma-based rebuild: navigation, footer, contact and social links.
// Values here come from the approved Figma frames, or from the existing site where the owner
// approved reuse (social destinations, decision D12). Nothing else from the legacy
// `site-content.ts` is carried over.

export const siteName = "WATFlight";

/** Header navigation, in Figma order. The join call-to-action is rendered separately. */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/sponsorship", label: "Sponsorship" },
] as const;

export const joinCta = { href: "/join", label: "Join WATFlight" } as const;

/**
 * Footer "Navigation" column. News is left out of both navigations while its stories are samples (owner,
 * 2026-12-21); the /news routes still exist and stay noindex.
 */
export const footerNavLinks = [
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/sponsorship", label: "Sponsorship" },
  { href: "/join", label: "Join WATFlight" },
] as const;

export const contact = {
  email: "admin@watflight.com",
  addressLines: ["University of Waterloo", "Waterloo, Ontario", "Canada"],
} as const;

export const institutionLabel = "University of Waterloo / Faculty of Engineering";

/**
 * Existing, previously verified destinations (decision D12). GitHub is intentionally omitted.
 * Icons are the exact SVGs from the approved Home frame (footer `akar-icons:*` layers).
 */
export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/watflight",
    icon: "/images/icons/social-linkedin.svg",
    iconSize: 17,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/watflight",
    icon: "/images/icons/social-instagram.svg",
    iconSize: 18,
  },
  {
    label: "Discord",
    href: "https://discord.gg/GVFaZvz2Zd",
    icon: "/images/icons/social-discord.svg",
    iconSize: 17,
  },
] as const;
