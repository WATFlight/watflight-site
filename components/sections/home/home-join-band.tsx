import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { joinBand } from "@/content/home";

/**
 * Cream "JOIN WATFLIGHT" band (Home frame). The title is "JOIN" followed by the WATFlight logo (the supplied
 * full logo, dark ink for the cream ground), so the heading's accessible name is "JOIN WATFlight".
 *
 * Owner-directed: this closing section fills a whole viewport below the sticky header
 * (`min-height: calc(100svh - var(--header-height))`), content centered both ways, rule stacks
 * full width. The footer starts after it.
 */
export function HomeJoinBand() {
  return (
    <CtaBand
      id={joinBand.id}
      fullViewport
      title={
        // One line, one baseline. The wordmark is sized in em so it stays just under "JOIN" at every width;
        // its `top` offset is the share of the artwork below the baseline (the descender of the "g").
        <span className="inline-flex flex-wrap items-baseline justify-center gap-x-[0.44em] text-[length:min(2rem,calc((100vw-56px)/10.4))] leading-[1.15] md:text-[2.75rem] xl:text-[4rem]">
          <span>{joinBand.lead}</span>
          <Image
            src={joinBand.wordmarkSrc}
            alt={joinBand.wordmarkAlt}
            width={1433}
            height={157}
            className="relative top-[0.18em] h-auto w-[6.875em]"
          />
        </span>
      }
      subtitle={joinBand.subtitle}
      description={joinBand.description}
    >
      {joinBand.actions.map(({ label, href, variant }, index) => (
        <Button key={label} href={href} variant={variant} data-arm={index === 0 ? "reveal" : undefined}>
          {label}
        </Button>
      ))}
    </CtaBand>
  );
}
