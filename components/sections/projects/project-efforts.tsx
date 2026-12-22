import { PageContainer } from "@/components/ui/page-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { projectEfforts } from "@/content/projects";

/**
 * The two development efforts as equal cards (side by side from 768px), then a single "More coming" line.
 * Each card's heading is the designation and the power source together, so it reads as one name.
 */
export function ProjectEfforts() {
  return (
    <section aria-labelledby="project-efforts-heading">
      <PageContainer className="pt-16 pb-16 md:pt-20 md:pb-20 xl:pt-24 xl:pb-24">
        {/* The SC cut draws the lowercase source as small caps, like Home's "what we are building". */}
        <SectionHeading
          as="h2"
          size="h2"
          id="project-efforts-heading"
          title={projectEfforts.title}
          titleClassName="font-(family-name:--font-display-sc)"
        />

        <ul role="list" className="mt-8 grid gap-6 md:mt-12 md:grid-cols-2 lg:gap-8">
          {projectEfforts.items.map((effort) => (
            <li key={effort.code} data-reveal="" className="flex">
              <SurfaceCard as="article" border="strong" className="flex w-full min-w-0 flex-col p-6 md:p-8">
                <h3>
                  <span className="type-h2 block text-blue">{effort.code}</span>
                  <span className="type-h5 mt-3 block text-ink">{effort.title}</span>
                </h3>
                <p className="type-body-lg mt-4 text-ink-2">{effort.description}</p>
                <p className="type-body mt-auto pt-8 text-ink">
                  <span className="type-eyebrow mb-2 block border-t border-rule pt-5 text-ink-2">Status</span>
                  {effort.status}
                </p>
              </SurfaceCard>
            </li>
          ))}
        </ul>

        <div data-reveal="" className="mt-10 flex flex-col gap-2 border-t border-rule pt-8 md:mt-12 md:flex-row md:items-baseline md:gap-8">
          <h3 className="type-h5 text-ink">{projectEfforts.more.title}</h3>
          <p className="type-body text-ink-2">{projectEfforts.more.description}</p>
        </div>
      </PageContainer>
    </section>
  );
}
