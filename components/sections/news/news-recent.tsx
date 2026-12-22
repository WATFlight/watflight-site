import { PageContainer } from "@/components/ui/page-container";
import { NewsCard } from "@/components/sections/news/news-card";
import { sectionTitleClass } from "@/components/sections/news/styles";
import { newsRecent } from "@/content/news";
import { cn } from "@/lib/cn";

/**
 * Recent updates (frame 344:1129): the `h2` and a list of two story cards (the
 * frame's other two were removed from this milestone). Two columns from 768px (28px apart; card heights follow
 * their content, equal across the row), one column below. Each card is one link to its article page. The
 * frame's "VIEW ALL NEWS" link is not drawn: every available story is already shown and the site has no separate
 * archive, so the only possible target would be this page itself.
 */
export function NewsRecent() {
  return (
    <section aria-labelledby="news-recent-heading">
      <PageContainer className="py-16 md:py-20 xl:py-24">
        <h2 id="news-recent-heading" data-reveal="" className={cn(sectionTitleClass, "text-ink")}>
          {newsRecent.title}
        </h2>
        <ul role="list" className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2 md:gap-7">
          {newsRecent.stories.map((story) => (
            <li key={story.title} data-reveal="" className="flex">
              <NewsCard story={story} sizes="(min-width: 1440px) 594px, (min-width: 768px) 45vw, 100vw" />
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
