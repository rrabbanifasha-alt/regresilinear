import type { Metadata } from 'next'
import Link from 'next/link'
import { RichText } from '@payloadcms/richtext-lexical/react'

import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Rafhan Mazaya Fathurrahman — Telecommunications Engineering, leadership, AIoT, and data.',
}

export default async function AboutPage() {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })

  return (
    <div className="bg-ink px-5 pb-24 pt-28 md:px-10 md:pt-32">
      <div className="mx-auto max-w-[900px]">
        <p className="text-[11px] uppercase tracking-[0.28em] text-fog">About</p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-6xl">
          {settings.fullName || 'Rafhan Mazaya Fathurrahman'}
        </h1>
        <p className="mt-4 text-sm uppercase tracking-[0.2em] text-fog">
          {settings.roleLine || 'President · HMTT Telco Tel-U'}
        </p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-fog">
          {settings.about ? (
            <div className="[&_p]:mb-4">
              <RichText data={settings.about} />
            </div>
          ) : (
            <>
              <p>
                I study Telecommunications Engineering at Telkom University and lead HMTT Telco
                Tel-U — coordinating staff across ministries and departments so members grow
                academically and professionally.
              </p>
              <p>
                My path crosses AIoT prototypes, data science competitions, web products, and
                international stages: 1st Runner-Up at UNIIC Hackathon in Uzbekistan, Top 3 at
                DataQuest DSI, and NSYSU Summer School in Taiwan.
              </p>
              <p>
                This site treats every project as a journey — including learning tools like linear
                regression — so the archive can scale as new chapters appear.
              </p>
            </>
          )}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/journeys"
            className="cursor-pointer border border-mist bg-mist px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-transparent hover:text-mist"
          >
            See journeys
          </Link>
          <a
            href={
              settings.linkedin ||
              'https://id.linkedin.com/in/rafhan-mazaya-fathurrahman-1183a7229'
            }
            target="_blank"
            rel="noreferrer"
            className="cursor-pointer border border-mist/40 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-mist"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  )
}
