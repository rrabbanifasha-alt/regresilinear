import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { getPayloadClient, mediaUrl } from '@/lib/payload'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'journeys',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  const journey = result.docs[0]
  if (!journey) return { title: 'Journey' }
  return {
    title: journey.title,
    description: journey.summary,
  }
}

export default async function JourneyDetailPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'journeys',
    where: {
      and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }],
    },
    limit: 1,
    depth: 2,
  })

  const journey = result.docs[0]
  if (!journey) notFound()

  const cover = mediaUrl(typeof journey.coverImage === 'object' ? journey.coverImage : null)
  const coverVideo = mediaUrl(
    typeof journey.coverVideo === 'object' ? journey.coverVideo : null,
  )

  return (
    <article className="bg-ink">
      <section className="relative min-h-[70svh] w-full overflow-hidden">
        {coverVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={cover || undefined}
          >
            <source src={coverVideo} />
          </video>
        ) : cover ? (
          <Image
            src={cover}
            alt={journey.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-horizon" />
        )}
        <div className="hero-scrim absolute inset-0" />
        <div className="relative z-10 flex min-h-[70svh] flex-col justify-end px-5 pb-16 pt-32 md:px-10 md:pb-20">
          <div className="mx-auto w-full max-w-[1100px]">
            <p className="text-[11px] uppercase tracking-[0.28em] text-fog">
              {journey.category} · {journey.year}
              {journey.location ? ` · ${journey.location}` : ''}
            </p>
            <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-mist md:text-6xl">
              {journey.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-mist/85">{journey.tagline}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1100px] gap-12 px-5 py-16 md:grid-cols-[1.4fr_0.8fr] md:px-10 md:py-24">
        <div>
          <h2 className="font-display text-2xl font-medium">The story</h2>
          <p className="mt-4 text-base leading-relaxed text-fog">{journey.summary}</p>

          <div className="mt-14 space-y-16">
            {(journey.chapters || []).map((chapter, index) => {
              const image = mediaUrl(typeof chapter.media === 'object' ? chapter.media : null)
              const video = mediaUrl(typeof chapter.video === 'object' ? chapter.video : null)
              return (
                <div key={chapter.id || index} className="border-t border-mist/10 pt-10">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-fog">
                    Chapter {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-medium tracking-tight">
                    {chapter.heading}
                  </h3>
                  <div className="prose-journey mt-5 max-w-none text-base leading-relaxed text-fog [&_a]:text-mist [&_a]:underline [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5">
                    {chapter.body ? <RichText data={chapter.body} /> : null}
                  </div>
                  {video ? (
                    <video
                      className="mt-8 w-full rounded-sm"
                      controls
                      playsInline
                      poster={image || undefined}
                    >
                      <source src={video} />
                    </video>
                  ) : image ? (
                    <div className="relative mt-8 aspect-[16/10] overflow-hidden">
                      <Image
                        src={image}
                        alt={chapter.heading}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 700px"
                      />
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>

        <aside className="h-fit border border-mist/15 p-6 md:sticky md:top-28">
          <p className="text-[11px] uppercase tracking-[0.22em] text-fog">Stack</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {(journey.techStack || []).map((item) => (
              <li
                key={item.id || item.label}
                className="border border-mist/20 px-3 py-1 text-xs tracking-wide text-mist/90"
              >
                {item.label}
              </li>
            ))}
          </ul>
          {journey.externalUrl ? (
            <a
              href={journey.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex cursor-pointer text-[11px] uppercase tracking-[0.2em] text-mist transition-opacity hover:opacity-70"
            >
              Open external link →
            </a>
          ) : null}
          <Link
            href="/journeys"
            className="mt-6 block cursor-pointer text-[11px] uppercase tracking-[0.2em] text-fog transition-opacity hover:opacity-70"
          >
            ← All journeys
          </Link>
        </aside>
      </section>
    </article>
  )
}
