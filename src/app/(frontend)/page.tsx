import { Hero } from '@/components/Hero'
import { JourneyRail } from '@/components/JourneyRail'
import type { JourneyCardData } from '@/components/JourneyCard'
import { getPayloadClient, mediaUrl } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayloadClient()

  const [settings, journeysResult] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
    payload.find({
      collection: 'journeys',
      depth: 1,
      limit: 24,
      sort: 'order',
      where: {
        _status: { equals: 'published' },
      },
    }),
  ])

  const journeys: JourneyCardData[] = journeysResult.docs.map((doc) => ({
    id: doc.id,
    title: doc.title,
    slug: doc.slug,
    tagline: doc.tagline,
    category: doc.category,
    year: doc.year,
    location: doc.location,
    coverUrl: mediaUrl(
      typeof doc.coverImage === 'object' ? doc.coverImage : null,
    ),
  }))

  const heroFromCms = mediaUrl(
    typeof settings.heroImage === 'object' ? settings.heroImage : null,
  )

  return (
    <>
      <Hero
        siteName={settings.siteName || 'RAFHAN'}
        headline={settings.headline || 'Every project is a journey.'}
        subheadline={
          settings.subheadline ||
          'Telecommunications Engineering · AIoT · Data · Leadership'
        }
        imageSrc={heroFromCms || '/hero-journey.png'}
        imageAlt="A solitary traveler looking across an open landscape"
      />
      <JourneyRail journeys={journeys} />
      <section className="border-t border-mist/10 px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-fog">Now</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight md:text-4xl">
              {settings.roleLine || 'President · HMTT Telco Tel-U'}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-fog">
              Building teams, shipping prototypes, and treating every competition and
              codebase as another mile on the map — including learning tools like{' '}
              <span className="text-mist">linear regression</span> that open the door to
              data science.
            </p>
          </div>
          <div className="flex flex-col justify-end gap-4 text-sm text-fog">
            <a
              href={
                settings.linkedin ||
                'https://id.linkedin.com/in/rafhan-mazaya-fathurrahman-1183a7229'
              }
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer border-b border-mist/20 pb-3 transition-colors hover:border-mist hover:text-mist"
            >
              LinkedIn profile →
            </a>
            <a
              href="/journeys/regresilinear"
              className="cursor-pointer border-b border-mist/20 pb-3 transition-colors hover:border-mist hover:text-mist"
            >
              Featured journey: Linear Regression →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
