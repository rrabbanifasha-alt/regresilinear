import Image from 'next/image'
import Link from 'next/link'

export type JourneyCardData = {
  id: string | number
  title: string
  slug: string
  tagline: string
  category: string
  year: string
  location?: string | null
  coverUrl: string | null
}

const categoryLabel: Record<string, string> = {
  engineering: 'Engineering',
  'data-ai': 'Data & AI',
  leadership: 'Leadership',
  competition: 'Competition',
  learning: 'Learning',
  life: 'Life',
}

export function JourneyCard({ journey }: { journey: JourneyCardData }) {
  return (
    <Link
      href={`/journeys/${journey.slug}`}
      className="group relative block min-h-[70vh] w-[min(85vw,420px)] shrink-0 overflow-hidden md:min-h-[75vh] md:w-[min(70vw,520px)]"
    >
      {journey.coverUrl ? (
        <Image
          src={journey.coverUrl}
          alt={journey.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 85vw, 520px"
        />
      ) : (
        <div className="absolute inset-0 bg-horizon" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/20" />
      <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
        <p className="text-[10px] uppercase tracking-[0.25em] text-fog">
          {categoryLabel[journey.category] || journey.category} · {journey.year}
          {journey.location ? ` · ${journey.location}` : ''}
        </p>
        <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-mist md:text-3xl">
          {journey.title}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-mist/75">{journey.tagline}</p>
      </div>
    </Link>
  )
}
