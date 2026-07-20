import type { Metadata } from 'next'

import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Contact',
}

export default async function ContactPage() {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })

  return (
    <div className="bg-ink px-5 pb-24 pt-28 md:px-10 md:pt-32">
      <div className="mx-auto max-w-[800px]">
        <p className="text-[11px] uppercase tracking-[0.28em] text-fog">Contact</p>
        <h1 className="mt-3 font-display text-4xl font-medium tracking-tight md:text-6xl">
          Let&apos;s open a new chapter
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-fog">
          Collaborations, competitions, research, or building something that travels — reach out.
        </p>

        <div className="mt-12 space-y-6 border-t border-mist/15 pt-10">
          {settings.email ? (
            <a
              href={`mailto:${settings.email}`}
              className="block cursor-pointer text-lg text-mist transition-opacity hover:opacity-70"
            >
              {settings.email}
            </a>
          ) : null}
          <a
            href={
              settings.linkedin ||
              'https://id.linkedin.com/in/rafhan-mazaya-fathurrahman-1183a7229'
            }
            target="_blank"
            rel="noreferrer"
            className="block cursor-pointer text-lg text-mist transition-opacity hover:opacity-70"
          >
            LinkedIn →
          </a>
          {settings.github ? (
            <a
              href={settings.github}
              target="_blank"
              rel="noreferrer"
              className="block cursor-pointer text-lg text-mist transition-opacity hover:opacity-70"
            >
              GitHub →
            </a>
          ) : null}
        </div>
      </div>
    </div>
  )
}
