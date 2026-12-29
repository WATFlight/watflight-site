import type { CSSProperties } from "react";
import Image from "next/image";
import type { SponsorEntry } from "@/content/sponsors";

/**
 * A still, wrapping row of logos for a short list (sponsors, software support), in the marquee's sizes and white
 * artwork. No client code: each logo is a plain lazy image in a box of its own aspect ratio.
 */
export function SponsorGroup({ entries, labelledBy }: { entries: readonly SponsorEntry[]; labelledBy: string }) {
  return (
    <ul role="list" aria-labelledby={labelledBy} className="sponsor-still">
      {entries.map((entry) => (
        <li key={entry.name}>
          {entry.kind === "image" ? (
            <Image
              src={entry.src}
              alt={entry.name}
              width={entry.width}
              height={entry.height}
              sizes={`${Math.ceil((entry.displayHeight * entry.width) / entry.height)}px`}
              className="sponsor-still__logo"
              style={
                {
                  "--logo-height": `${entry.displayHeight}px`,
                  "--logo-ratio": entry.width / entry.height,
                } as CSSProperties
              }
            />
          ) : (
            <span
              className="sponsor-marquee__wordmark"
              style={
                {
                  "--wordmark-size": `${entry.fontSize}px`,
                  "--wordmark-max": `${entry.maxWidth}px`,
                } as CSSProperties
              }
            >
              {entry.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
