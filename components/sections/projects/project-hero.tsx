import { MediaFrame } from "@/components/ui/media-frame";
import { PageContainer } from "@/components/ui/page-container";
import { projectHero } from "@/content/projects";

/**
 * Current Project hero. Headline centred as in the frame (frame 333:496), then the UAV on its own
 * (content/assets.ts `PROJ-HERO`, concept artwork, 2172 x 724) as the centrepiece, then the two paragraphs:
 * the intro and the goal as a centred pair of columns from 1024px, stacked and centred below that.
 *
 * The whole picture is always shown at its own 3:1 proportions, never cropped, so both wing tips and the tail
 * stay in view: the full content width (1312px at 1440px), and on phones 8px wider than the text on each side.
 *
 * The file's ground is near-black (levels 0 to 4), not the page's #050505, so the image is composited with
 * `mix-blend-mode: lighten`: every ground pixel becomes the page colour and no rectangle shows. Blending needs
 * that colour painted behind the image in the same stacking context, hence `bg-canvas` on the wrapper (the
 * wrapper must not get a z-index, opacity, transform or filter).
 */
export function ProjectHero() {
  return (
    <section aria-labelledby="project-hero-heading" className="relative isolate">
      <PageContainer className="relative flex flex-col items-center pt-14 pb-16 text-center md:pt-20 md:pb-20 xl:pt-24 xl:pb-24">
        <h1
          id="project-hero-heading"
          data-enter="headline"
          className="type-display-page relative z-10 text-center text-blue xl:whitespace-pre"
        >
          <span className="block">{`${projectHero.titleLines[0]} `}</span>
          <span className="block">{projectHero.titleLines[1]}</span>
        </h1>

        <div className="relative -mx-2 mt-6 w-[calc(100%+1rem)] bg-canvas md:mx-0 md:w-full">
          <MediaFrame
            slot="PROJ-HERO"
            alt={projectHero.imageAlt}
            sizes="(min-width: 1440px) 1312px, (min-width: 1280px) calc(100vw - 128px), (min-width: 1024px) calc(100vw - 96px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 24px)"
            priority
            quality={90}
            scan
            className="w-full bg-transparent!"
            imageClassName="object-contain mix-blend-lighten"
          />
        </div>

        <div className="mt-8 flex w-full max-w-[900px] flex-col items-center gap-6 lg:mt-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-16">
          <p
            data-enter="rise"
            data-step="3"
            className="type-body-lg relative z-10 max-w-[536px] text-pretty text-ink-2 lg:text-left"
          >
            {projectHero.intro}
          </p>
          <p
            data-enter="rise"
            data-step="4"
            className="type-body-lg relative z-10 max-w-[536px] text-pretty text-ink-2 lg:text-left"
          >
            {projectHero.goal}
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
