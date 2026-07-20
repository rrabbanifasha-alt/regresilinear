import { JourneyCard, type JourneyCardData } from '@/components/JourneyCard'

export function JourneyRail({ journeys }: { journeys: JourneyCardData[] }) {
  if (!journeys.length) {
    return (
      <section className="px-5 py-24 md:px-10">
        <p className="text-fog">No journeys published yet. Add them in the CMS at /admin.</p>
      </section>
    )
  }

  return (
    <section className="relative border-t border-mist/10 bg-ink py-20 md:py-28">
      <div className="mx-auto mb-10 flex max-w-[1400px] items-end justify-between px-5 md:px-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-fog">The path</p>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight md:text-5xl">
            Journeys so far
          </h2>
        </div>
        <p className="hidden max-w-xs text-right text-sm leading-relaxed text-fog md:block">
          Scroll sideways — each chapter is a project, competition, or season of growth.
        </p>
      </div>

      <div className="flex gap-4 overflow-x-auto px-5 pb-6 md:gap-6 md:px-10 [scrollbar-width:thin]">
        {journeys.map((journey) => (
          <JourneyCard key={journey.id} journey={journey} />
        ))}
      </div>
    </section>
  )
}
