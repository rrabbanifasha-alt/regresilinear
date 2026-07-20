import type { Metadata } from 'next'
import { JourneyCard, type JourneyCardData } from '@/components/JourneyCard'
import { getPayloadClient, mediaUrl } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Journeys',
  description: 'Projects and chapters from Rafhan Mazaya Fathurrahman — told as journeys.',
}

export default async function JourneysPage() {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'journeys',
    depth: 1,
    limit: 50,
    sort: 'order',
    where: { _status: { equals: 'published' } },
  })

  const journeys: JourneyCardData[] = result.docs.map((doc) => ({
    id: doc.id,
    title: doc.title,
    slug: doc.slug,
    tagline: doc.tagline,
    category: doc.category,
    year: doc.year,
    location: doc.location,
    coverUrl: mediaUrl(typeof doc.coverImage === 'object' ? doc.coverImage : null),
  }))

  return (
    <div className="bg-ink pt-28 md:pt-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="text-[11px] uppercase tracking-[0.28em] text-fog">Work</p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-6xl">
          Journeys
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-fog">
          Each entry is a chapter — competitions, products, leadership seasons, and learning
          tools. The archive grows as new roads open.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-[1400px] gap-4 px-5 pb-24 sm:grid-cols-2 lg:grid-cols-3 md:px-10">
        {journeys.map((journey) => (
          <div key={journey.id} className="min-h-[420px] [&_a]:w-full [&_a]:min-h-[420px]">
            <JourneyCard journey={journey} />
          </div>
        ))}
      </div>
    </div>
  )
}
