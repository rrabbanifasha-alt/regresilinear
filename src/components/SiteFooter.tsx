import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-mist/10 bg-ink px-5 py-16 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em]">Rafhan</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-fog">
            Life told through journeys — engineering, data, leadership, and the roads between them.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.2em] text-fog">
          <Link href="/journeys" className="cursor-pointer transition-opacity hover:opacity-70">
            Journeys
          </Link>
          <Link href="/about" className="cursor-pointer transition-opacity hover:opacity-70">
            About
          </Link>
          <a
            href="https://id.linkedin.com/in/rafhan-mazaya-fathurrahman-1183a7229"
            target="_blank"
            rel="noreferrer"
            className="cursor-pointer transition-opacity hover:opacity-70"
          >
            LinkedIn
          </a>
          <Link href="/admin" className="cursor-pointer transition-opacity hover:opacity-70">
            CMS
          </Link>
        </div>
      </div>
    </footer>
  )
}
