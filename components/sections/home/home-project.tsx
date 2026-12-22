import { Button } from "@/components/ui/button";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageContainer } from "@/components/ui/page-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { project } from "@/content/home";
import { DevelopmentProgress } from "@/components/sections/home/development-progress";
import { FrameBrackets } from "@/components/ui/frame-brackets";

/**
 * "what we are building" (Home frame): a 760:533 split at 1280px and up, a 760x332 image with a
 * #2B2B2B border beside a #0F0F0F card with a 19px gap, then the development-progress row.
 * The image is illustrative, not a photograph of the team's aircraft (`HOME-PROJECT` in content/assets.ts).
 */
export function HomeProject() {
  return (
    <section aria-labelledby="home-project-heading" className="pt-16 pb-12 md:pt-20 xl:pt-24 xl:pb-16">
      <PageContainer>
        <SectionHeading id="home-project-heading" title={project.title} />
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-5 xl:mt-12 xl:grid-cols-[760fr_533fr] xl:gap-[19px]">
          <div className="relative aspect-[760/332] xl:aspect-auto xl:min-h-[332px]">
            <MediaFrame
              slot="HOME-PROJECT"
              alt={project.imageAlt}
              sizes="(min-width: 1440px) 760px, (min-width: 1280px) 52vw, (min-width: 1024px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
              bordered
              fluid
              className="h-full w-full"
              // Keeps the tail and the nose wheel in the 2.29:1 frame and the taller 2.0:1 one at 1280px.
              imageClassName="object-[50%_47%]"
            />
            <FrameBrackets />
          </div>
          <SurfaceCard
            as="article"
            data-reveal=""
            className="flex min-w-0 flex-col items-start justify-center gap-6 px-5 py-7 sm:px-8 sm:py-10"
          >
            <h3 className="type-h2 text-ink">{project.cardTitle}</h3>
            <p className="type-body text-ink-2">{project.cardBody}</p>
            <Button href={project.action.href} variant={project.action.variant} wrap>
              {project.action.label}
            </Button>
          </SurfaceCard>
        </div>
      </PageContainer>

      <DevelopmentProgress className="mt-12 xl:mt-11" />
    </section>
  );
}
