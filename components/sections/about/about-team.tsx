import { MediaFrame } from "@/components/ui/media-frame";
import { PageContainer } from "@/components/ui/page-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { team } from "@/content/about";

/**
 * Meet the team (frame 262:80), anchor `#leadership` (target of Home's "Explore our teams").
 *
 * Five leads, each a 4:5 portrait in a 1px #444444 frame, then the name (Std Wide 28/36), a 45px #1F4FBF
 * accent rule and the role (Geist Medium 18/26, #969690), 19px, 10px and 9px apart as in the frame. The
 * pictures are crops that keep every head at about the same size and height (content/assets.ts).
 *
 * Layout: centred wrapping rows so no row is forced into narrow columns: one card per row below 480px, two
 * from 480px, three from 768px (three then two) and all five in one row from 1280px, filling the content
 * width (32px gaps; about 237px a card at 1440px). A card is never wider than 256px, so the smallest picture
 * (520px wide) is never enlarged, even on a 2x screen. The cards use the page's scroll reveal (staggered, and
 * off under reduced motion); they are not links, so they have no hover state.
 * `scroll-mt` leaves 48px of air above the heading when the anchor is followed.
 */
export function AboutTeam() {
  return (
    <section
      id={team.id}
      aria-labelledby="about-team-heading"
      className="scroll-mt-[calc(var(--header-height)+48px)]"
    >
      <PageContainer className="pb-16 md:pb-20 xl:pb-[82px]">
        <SectionHeading id="about-team-heading" title={team.title} />
        <ul
          role="list"
          className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-10 md:mt-10 md:gap-x-6 md:gap-y-12 xl:mt-[42px] xl:flex-nowrap xl:gap-x-8"
        >
          {team.members.map((member) => (
            <li
              key={member.name}
              data-reveal=""
              className="w-full max-w-[256px] min-[480px]:w-[calc((100%-20px)/2)] md:w-[calc((100%-48px)/3)] xl:w-[calc((100%-128px)/5)]"
            >
              <article>
                <MediaFrame
                  slot={member.portrait.slot}
                  alt={member.portrait.alt}
                  sizes="(min-width: 1440px) 237px, (min-width: 1280px) calc((100vw - 256px) / 5), (min-width: 1024px) 256px, (min-width: 768px) calc((100vw - 112px) / 3), 256px"
                  fluid
                  motion="none"
                  className="aspect-[4/5] w-full border border-rule-strong"
                />
                <h3 className="type-h3 mt-[19px] text-ink">{member.name}</h3>
                <span aria-hidden="true" className="mt-2.5 block h-px w-[45px] bg-blue-dark" />
                <p className="type-h5 mt-[9px] text-balance text-ink-2">{member.role}</p>
              </article>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
