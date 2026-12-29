import { categories } from "@/data/catalog";
import { ButtonLink } from "@/components/ui/button";
import { MoonLogoMark } from "@/components/brand/logo-marks";
import {
  CloudLineSvg,
  CornerStitchMarks,
  StarStitchSvg,
} from "@/components/brand/baby-svgs";
import { SleepingBearEmpty } from "@/components/motion/baby-loaders";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="fabric-grain relative flex flex-1 items-center overflow-hidden py-14 sm:py-20"
    >
      <CloudLineSvg className="animate-cloud-drift pointer-events-none absolute top-10 left-8 hidden h-8 w-24 text-line-strong/70 sm:block" />
      <CloudLineSvg className="animate-cloud-drift pointer-events-none absolute top-20 right-10 hidden h-7 w-20 text-line-strong/60 sm:block [animation-delay:-6s]" />

      <div className="container-nest relative z-10 flex max-w-2xl flex-col items-center gap-6">
        {/* Hanging stitched moon */}
        <div aria-hidden="true" className="flex flex-col items-center">
          <div className="stitch-thread-v h-7" />
          <div className="animate-moon-sway">
            <MoonLogoMark variant="crescent" className="h-12 w-12" />
          </div>
        </div>

        <div className="relative flex w-full flex-col items-center gap-5 rounded-[var(--radius-card)] border-2 border-dashed border-line-strong bg-surface-elevated px-6 py-10 text-center shadow-tinted sm:px-10">
          <CornerStitchMarks />

          <div className="flex items-center gap-3">
            <StarStitchSvg className="h-5 w-5" />
            <span className="font-display text-4xl font-semibold tracking-tight text-button tabular-nums sm:text-[4rem] leading-none">
              404
            </span>
            <StarStitchSvg className="h-5 w-5" />
          </div>

          <SleepingBearEmpty
            title="This little page went to nap"
            description="We could not find that link, so let us bring you gently back home or to the nursery shelves."
            className="border-0 bg-transparent py-2"
            action={
              <div className="flex flex-wrap items-center justify-center gap-3">
                <ButtonLink href="/" size="lg">
                  Go home
                </ButtonLink>
                <ButtonLink href="/shop" variant="secondary" size="lg">
                  Browse shop
                </ButtonLink>
              </div>
            }
          />

          <div className="flex flex-wrap items-center justify-center gap-2 border-t border-line pt-5">
            {categories.slice(0, 4).map((cat) => (
              <ButtonLink
                key={cat.slug}
                href={`/shop/${cat.slug}`}
                variant="soft"
                size="sm"
              >
                {cat.shortName}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
