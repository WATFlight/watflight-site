import Image from "next/image";
import { cn } from "@/lib/cn";

type LogoProps = {
  size?: "header" | "footer";
  /**
   * Header only: also render the dark artwork and swap between the two with the header theme
   * (`group/header` with `data-theme="light"`), so the logo never goes through a raster filter.
   */
  themed?: boolean;
  className?: string;
};

// The artwork per placement. `onDark` is the cream (#f4f4f0) ink for the dark canvas; `onLight` is the same
// vector in #050505. Width and height are the SVG's own viewBox, so the box has the artwork's exact ratio.
const logo = {
  onDark: "/images/brand/watflight-logo.svg",
  onLight: "/images/brand/watflight-logo-dark.svg",
  width: 1432.97,
  height: 157.27,
};

/**
 * WATFlight logo: the lowercase "w ▶ t f l i g h t" wordmark, in which the arrow mark takes the place of the
 * "a". Supplied by the team as `full_logo.png` (2170x725, white on black) and rebuilt as a vector by fitting
 * straight lines and circular arcs to the PNG's sub-pixel outlines (no font, no auto-trace): every outline
 * sits within 0.6px of the supplied artwork at its 2170px size. `watflight-logo.svg` is the exact vector,
 * `watflight-logo-dark.svg` the same paths in #050505. The standalone square mark lives in
 * `watflight-mark*.svg` and the app icons.
 *
 * - Header: 20px tall (about 182px wide).
 * - Footer: fills the 429px-at-most link around it.
 * The images are decorative: the surrounding link supplies the accessible name.
 */
export function Logo({ size = "header", themed = false, className }: LogoProps) {
  const isFooter = size === "footer";
  const { onDark, onLight, width, height } = logo;
  // Footer: fill the 429px-at-most link around it (a definite width), not a fixed 429px with max-w-full: a
  // percentage max-width inside a shrink-to-fit link does not constrain an image that fails to load, which
  // then pushed the page sideways below about 430px.
  const sizeClasses = isFooter ? "h-auto w-full" : "h-5 w-auto";

  return (
    <>
      <Image
        src={onDark}
        alt=""
        width={width}
        height={height}
        className={cn(sizeClasses, themed && "group-data-[theme=light]/header:hidden", className)}
      />
      {themed ? (
        <Image
          src={onLight}
          alt=""
          width={width}
          height={height}
          className={cn(sizeClasses, "hidden group-data-[theme=light]/header:block", className)}
        />
      ) : null}
    </>
  );
}
