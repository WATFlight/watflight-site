import { NewsFeaturedCard } from "@/components/sections/news/news-featured-card";
import { PageContainer } from "@/components/ui/page-container";
import { newsHero } from "@/content/news";

/**
 * News page opening (frame 344:1129, 1440px reference): the page header (the page's one `h1` in
 * heading capitals, 56/66 from 1280px so "LATEST FROM" fits its column, and a short introduction) and, as a
 * separate block below it, the featured story as a card (`NewsFeaturedCard`). From 1024px the header is two
 * columns on the card's own 48% / 52% split, so the introduction starts on the same line as the card's picture
 * and sits on the heading's baseline; below that it stacks.
 */
export function NewsHero() {
  return (
    <section aria-labelledby="news-heading">
      <PageContainer className="pt-14 pb-16 md:pt-20 md:pb-20 xl:pt-24 xl:pb-24">
        <div className="grid gap-y-6 lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)] lg:items-end">
          <div>
            <h1
              id="news-heading"
              data-enter="headline"
              className="type-display-page max-w-[600px] text-ink xl:text-[56px] xl:leading-[66px]"
            >
              {newsHero.title}
            </h1>
          </div>
          <p data-enter="rise" data-step="1" className="type-body-lg max-w-[480px] text-ink-2 lg:pb-1.5">
            {newsHero.intro}
          </p>
        </div>

        <div data-enter="rise" data-step="2" className="mt-10 md:mt-14">
          <NewsFeaturedCard />
        </div>
      </PageContainer>
    </section>
  );
}
