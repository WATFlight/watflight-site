/**
 * Decorative layers for the Home hero's opening sequence ("hangar awakening"). Everything here is
 * aria-hidden, pointer-events: none, transparent at rest and drawn only by CSS keyframes in app/motion.css
 * (section "Home hero"), so the finished hero is exactly the designed page.
 *
 * - A closed vignette that opens as the light passes.
 * - Four targeting brackets that lock around the aircraft and then retire (from 1024px).
 *
 * `.hm-cover` is a box the same size and position as the picture as object-fit: cover draws it (from the same
 * --ox and --oy that home-hero.tsx gives the image), so the brackets, placed in percentages of the 1672 x 941
 * picture, stay on the aircraft however the window crops it. The aircraft spans 47.85% to 98.5% of the width
 * and 33.7% to 54.9% of the height; the brackets stand 12px outside that.
 *
 * There is deliberately no drawn trace or node: the picture already carries its own route line and node.
 */
export function HeroMotif() {
  return (
    <div aria-hidden="true" data-hero-motif className="hm-root pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hm-vignette" />

      <div className="hm-cover">
        <span data-bracket="tl" className="hm-bracket top-[calc(33.7%-12px)] left-[calc(47.85%-12px)] hidden border-t-[1.5px] border-l-[1.5px] lg:block" />
        <span data-bracket="tr" className="hm-bracket top-[calc(33.7%-12px)] right-[calc(1.5%-10px)] hidden border-t-[1.5px] border-r-[1.5px] lg:block" />
        <span data-bracket="bl" className="hm-bracket bottom-[calc(45.1%-12px)] left-[calc(47.85%-12px)] hidden border-b-[1.5px] border-l-[1.5px] lg:block" />
        <span data-bracket="br" className="hm-bracket right-[calc(1.5%-10px)] bottom-[calc(45.1%-12px)] hidden border-r-[1.5px] border-b-[1.5px] lg:block" />
      </div>
    </div>
  );
}
