import { Button } from "@/components/ui/button";
import { MediaFrame } from "@/components/ui/media-frame";
import { PageContainer } from "@/components/ui/page-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { HeroMotif } from "@/components/sections/home/hero-motif";
import { hero } from "@/content/home";

// The picture fades to the page colour at its bottom edge (where the headline and copy sit), a little on the
// dark left side and very slightly under the header. The aircraft itself is never covered.
const heroOverlay =
  "[background-image:linear-gradient(0deg,#050505_0%,rgba(5,5,5,0.88)_12%,rgba(5,5,5,0.55)_30%,rgba(5,5,5,0)_55%),linear-gradient(90deg,rgba(5,5,5,0.55)_0%,rgba(5,5,5,0.25)_30%,rgba(5,5,5,0)_50%),linear-gradient(180deg,rgba(5,5,5,0.4)_0%,rgba(5,5,5,0)_12%)]";

// Wider than 1920px it ends in a feather instead of a hard vertical edge. The right feather starts past the
// wing tip (98.5% of the width).
const heroFeather =
  "min-[1921px]:[mask-image:linear-gradient(90deg,transparent_0,#000_6%,#000_98.6%,transparent_100%)]";

/**
 * Hero: the expanded concept picture (1672 x 941, content/assets.ts `HOME-HERO`) as the full first screen.
 *
 * From 1024px it fills the window under the header (660 to 941px tall; full width up to 1920px, feathered
 * beyond that) and the text is set over its darker lower part: the headline bottom left, the introduction and
 * actions bottom right. Below 1024px it is a near-square band (as tall as the window is wide, at most 640px)
 * with the headline overlapping its lower third; on a phone held sideways it is one screen tall and the
 * headline follows it.
 *
 * The picture is drawn with object-fit: cover and anchored to its right edge (--ox: 1), so a narrower window
 * only trims the dark left side and both wing tips stay in view; --oy trims more sky than ground when a short,
 * wide window cuts the height, which lifts the aircraft clear of the text. `hero-motif.tsx` uses the same two
 * values to line its brackets up with the aircraft.
 *
 * `sizes` is the width the picture is drawn at, not the width of its box: height x 1672/941 when the box is
 * narrower than the picture (178vw for the square phone band, 1137px for the 640px one).
 *
 * Motion: "hangar awakening" (app/motion.css, section "Home hero"): the picture is already in its final layout
 * under a dark exposure veil; one broad light pass crosses it and brings up the aircraft; the headline is
 * exposed by the same slanted edge; the copy and actions settle; four brackets lock around the aircraft and
 * retire. The picture itself is never scaled, tinted or filtered.
 */
export function HomeHero() {
  return (
    <section data-hero="" aria-labelledby="home-hero-heading" className="relative isolate">
      <div
        className={`relative z-0 mx-auto h-[min(100vw,640px)] w-full max-w-[1920px] [--ox:1] [--oy:0.55] max-lg:landscape:h-[min(calc(100svh-var(--header-height)),640px)] lg:h-[clamp(660px,calc(100svh-var(--header-height)),941px)] ${heroFeather}`}
      >
        <MediaFrame
          slot="HOME-HERO"
          alt={hero.imageAlt}
          sizes="(min-width: 1920px) 1920px, (min-width: 1200px) 100vw, (min-width: 1024px) 1280px, (min-width: 640px) 1137px, 178vw"
          priority
          quality={90}
          scan="hangar"
          fluid
          className="h-full w-full"
          imageClassName="[object-position:calc(var(--ox)*100%)_calc(var(--oy)*100%)]"
          overlayClassName={heroOverlay}
        />
        <HeroMotif />
      </div>

      <PageContainer className="relative z-10 -mt-[min(30vw,190px)] pb-14 md:pb-16 max-lg:landscape:mt-2 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:pb-12 xl:pb-16">
        <div className="grid gap-6 md:gap-8 lg:grid-cols-[minmax(0,540px)_minmax(0,1fr)] lg:items-end lg:gap-x-8 xl:grid-cols-[minmax(0,752px)_minmax(342px,1fr)] xl:gap-x-12 min-[1440px]:gap-x-16">
          <SectionHeading
            as="h1"
            size="display-hero"
            id="home-hero-heading"
            title={hero.title}
            motion="none"
          />
          <div className="flex flex-col gap-6 md:gap-8 lg:max-w-[400px] lg:justify-self-end">
            <p data-enter="rise" data-step="4" className="type-body-lg max-w-[644px] text-ink-2">
              {hero.intro}
            </p>
            <div data-enter="rise" data-step="5" className="flex flex-wrap gap-4 md:gap-[33px]">
              {hero.actions.map(({ label, href, variant }, index) => (
                <Button key={label} href={href} variant={variant} data-arm={index === 0 ? "enter" : undefined}>
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
