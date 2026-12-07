import Link from "next/link";
import { NewsFeaturedMedia } from "@/components/sections/news/news-featured-media";
import { featuredTitleClass } from "@/components/sections/news/styles";
import { assetSlots } from "@/content/assets";
import { newsFeatured, newsHero, newsHref } from "@/content/news";
import { cn } from "@/lib/cn";

/**
 * The featured story as one card: label and date, `h2` title, summary, a "READ ARTICLE" cue and the picture,
 * on the raised surface with a thin border so it reads as an article and not as part of the page header. From
 * 1024px it is split 48% / 52% (text left, picture right, the text centered on the picture's height); below
 * that the picture sits on top of the text.
 *
 * Like the "Recent updates" cards, the whole card is ONE link: the link is the title (so its accessible name is
 * the story title and there is a single focus stop) and its `::after` covers the card. The "READ ARTICLE" cue
 * only looks like the site's light button and is hidden from assistive technology. Hover lightens the border,
 * turns the title light blue and the cue blue, and eases the picture in; keyboard focus draws the 2px focus ring
 * around the whole card (the title's own outline is replaced by it).
 *
 * It assumes one picture. If more slides are added, `NewsFeaturedMedia`'s controls already sit above the link.
 */
export function NewsFeaturedCard() {
  const { story, slides } = newsFeatured;
  const first = assetSlots[slides[0].slot];
  const mediaSlides = slides.map((slide) => ({ src: assetSlots[slide.slot].path, alt: slide.alt }));

  return (
    <article
      data-card=""
      aria-labelledby="news-featured-title"
      className="group relative grid border border-rule bg-surface transition-colors duration-150 hover:border-rule-strong has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 motion-reduce:transition-none lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)]"
    >
      <NewsFeaturedMedia
        className="p-5 pb-0 md:p-6 md:pb-0 lg:order-2 lg:self-center lg:p-6 lg:pl-0"
        slides={mediaSlides}
        width={first.width}
        height={first.height}
        // The 16:9 picture is cover-cropped by height into this 1.145:1 frame, so it renders about 1.55x as wide
        // as the frame: these are those rendered widths, not the frame's.
        sizes="(min-width: 1440px) 1020px, (min-width: 1024px) 75vw, (min-width: 768px) calc(155vw - 177px), calc(155vw - 127px)"
        priority
      />

      <div className="flex flex-col items-start justify-center p-5 pt-6 md:p-6 md:pt-8 lg:order-1 lg:p-10 xl:px-14">
        <p className="type-eyebrow text-ink-2">
          <span className="text-blue-light">{newsHero.featuredLabel}</span>
          <span aria-hidden="true"> · </span> <time dateTime={story.dateTime}>{story.date}</time>
        </p>
        <h2 id="news-featured-title" className={cn(featuredTitleClass, "mt-4 max-w-[520px] text-balance md:mt-5")}>
          <Link
            href={newsHref(story)}
            className="transition-colors duration-150 group-hover:text-blue-light after:absolute after:inset-0 after:z-[4] after:content-[''] focus-visible:outline-none motion-reduce:transition-none"
          >
            {story.title}
          </Link>
        </h2>
        <p className="type-body-lg mt-4 max-w-[520px] text-ink-2 md:mt-5">{story.summary}</p>
        <span
          aria-hidden="true"
          className="type-button mt-8 inline-flex h-12 items-center gap-3 rounded-control bg-ink px-6 whitespace-nowrap text-canvas transition-colors duration-150 group-hover:bg-blue group-has-[a:focus-visible]:bg-blue motion-reduce:transition-none"
        >
          {newsHero.readLabel}
          <span className="motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-1 motion-safe:group-has-[a:focus-visible]:translate-x-1">
            →
          </span>
        </span>
      </div>
    </article>
  );
}
