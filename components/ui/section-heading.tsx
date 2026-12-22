import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type HeadingLevel = "h1" | "h2" | "h3";

/** Visual size, named after the Figma text styles. The semantic level is chosen with `as`. */
type HeadingSize = "display-hero" | "display-page" | "h2" | "h3";

const sizeClasses: Record<HeadingSize, string> = {
  "display-hero": "type-display-hero",
  "display-page": "type-display-page",
  h2: "type-h2",
  h3: "type-h3",
};

type SectionHeadingProps = {
  title: ReactNode;
  as?: HeadingLevel;
  size?: HeadingSize;
  description?: ReactNode;
  align?: "left" | "center";
  id?: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  /**
   * Motion (app/motion.css). `reveal` (default): title and description rise in once as they
   * scroll into view. `enter`: a first-paint sequence for a page's opening heading, starting at `step`.
   * `none`: static.
   */
  motion?: "reveal" | "enter" | "none";
  step?: number;
};

/**
 * Heading block: a heading element, and an optional description in Body/Large.
 * Each page uses exactly one `h1`; section titles are `h2`, and sub-section titles `h3`.
 */
export function SectionHeading({
  title,
  as: Tag = "h2",
  size = "display-page",
  description,
  align = "left",
  id,
  className,
  titleClassName,
  descriptionClassName,
  motion = "reveal",
  step = 0,
}: SectionHeadingProps) {
  // Each part carries its own attribute so they can arrive one after another.
  const part = (offset: number, kind: "rise" | "headline" = "rise") =>
    motion === "enter"
      ? { "data-enter": kind, "data-step": Math.min(step + offset, 7) }
      : motion === "reveal"
        ? { "data-reveal": "" }
        : {};

  return (
    // The default heading color is inherited from the wrapper so `titleClassName` can override it.
    <div className={cn("text-ink", align === "center" && "text-center", className)}>
      <Tag id={id} className={cn(sizeClasses[size], titleClassName)} {...part(0, Tag === "h1" ? "headline" : "rise")}>
        {title}
      </Tag>
      {description ? (
        <p
          className={cn("type-body-lg mt-6 max-w-[644px] text-ink-2", align === "center" && "mx-auto", descriptionClassName)}
          {...part(1)}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
