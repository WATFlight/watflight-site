import type { ReactNode } from "react";

/**
 * The sponsors & partners area as one solid-black "blackout panel" (owner-directed): a block of
 * #050505 with no internal lines, no rule stack at its top and no box around the marquee. Spacing
 * and alignment separate the heading, the scrolling logos and the partner content.
 * Its only boundary is at the bottom, where the Join band's own top rule stack is the next thing on the
 * page.
 */
export function HomeBlackoutPanel({ children }: { children: ReactNode }) {
  return <div className="bg-canvas">{children}</div>;
}
