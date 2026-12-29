import { PageContainer } from "@/components/ui/page-container";
import { cn } from "@/lib/cn";
import { SponsorMarqueeRows } from "@/components/sections/home/sponsor-marquee-rows";
import { sponsorMarqueeRows, sponsorsBy } from "@/content/sponsors";
import { sponsorshipPartners } from "@/content/sponsorship";
import { SponsorGroup } from "@/components/sections/sponsorship/sponsor-group";
import { h2Class } from "@/components/sections/sponsorship/styles";

// One accessible entry plus two inert, aria-hidden copies of each row's group, the same count Home uses
// (the copies cover any screen up to 4,500px wide).
const MARQUEE_COPIES = 3;

const groupTitleClass = "type-h4 text-ink";

/**
 * Sponsors and partners, grouped by support type so no organization is shown as something it is not: sponsors
 * and software support as still rows, partners as two looping rows in Home's marquee treatment (white logos,
 * edge fade, pause control, reduced-motion fallback). The roster and row assignment live in content/sponsors.ts.
 */
export function SponsorshipPartners() {
  const { title, description, groups } = sponsorshipPartners;

  return (
    <section aria-labelledby="sponsorship-partners-heading">
      <div className="py-16 md:py-20 xl:py-24">
        <PageContainer>
          <h2 id="sponsorship-partners-heading" data-reveal="" className={cn(h2Class, "text-ink")}>
            {title}
          </h2>
          <p data-reveal="" className="type-body-lg mt-4 max-w-[640px] text-pretty text-ink-2">
            {description}
          </p>

          {(["sponsor", "software"] as const).map((relationship) => (
            <div key={relationship} data-reveal="fade" className="mt-12 md:mt-14">
              <h3 id={`sponsors-${relationship}`} className={groupTitleClass}>
                {groups[relationship]}
              </h3>
              <SponsorGroup entries={sponsorsBy(relationship)} labelledBy={`sponsors-${relationship}`} />
            </div>
          ))}

          <h3 id="sponsors-partner" data-reveal="" className={cn(groupTitleClass, "mt-12 md:mt-14")}>
            {groups.partner}
          </h3>
        </PageContainer>

        <div data-reveal="fade" className="mt-8">
          <SponsorMarqueeRows rows={sponsorMarqueeRows} copies={MARQUEE_COPIES} labelledBy="sponsors-partner" />
        </div>
      </div>
    </section>
  );
}
