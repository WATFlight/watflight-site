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

// The artwork per placement. `onDark` is white for the dark canvas; `onLight` is the same vector in #050505.
const artwork = {
  header: {
    onDark: "/images/brand/watflight-header-lockup.svg",
    onLight: "/images/brand/watflight-header-lockup-dark.svg",
    width: 191,
    height: 36,
  },
  footer: {
    onDark: "/images/brand/watflight-lockup.svg",
    onLight: "/images/brand/watflight-lockup-dark.svg",
    width: 429,
    height: 72,
  },
};

/**
 * WATFlight lockup (mark + wordmark).
 * - Footer: the exact vector from the approved Home frame's header `LOGO` layer
 *   (`watflight-lockup.svg`; `watflight-lockup-dark.svg` is the same with #050505 fills), at 429px wide,
 *   which is how the Figma footer scales it.
 * - Header (owner refinement): `watflight-header-lockup*.svg`, the same two vectors with ONE change: the
 *   wordmark is scaled to 87% about the mark's vertical centre and set 9.5 units from the mark (it was
 *   10.7). The mark itself, the artwork's height and so its size on screen are unchanged; the paths are
 *   untouched (a single `transform` on the wordmark and a narrower viewBox).
 * The images are decorative: the surrounding link supplies the accessible name.
 */
export function Logo({ size = "header", themed = false, className }: LogoProps) {
  const isFooter = size === "footer";
  const { onDark, onLight, width, height } = artwork[size];
  // Footer: fill the 429px-at-most link around it (a definite width), not a fixed 429px with max-w-full: a
  // percentage max-width inside a shrink-to-fit link does not constrain an image that fails to load, which
  // then pushed the page sideways below about 430px.
  const sizeClasses = isFooter ? "h-auto w-full" : "h-9 w-auto";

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
