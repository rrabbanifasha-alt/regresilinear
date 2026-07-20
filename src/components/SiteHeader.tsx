import Link from 'next/link'

export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1400px] items-start justify-between px-5 py-6 md:px-10 md:py-8">
        <nav className="pointer-events-auto flex gap-6 text-[11px] font-medium uppercase tracking-[0.22em] text-mist/90 md:gap-8">
          <Link
            href="/journeys"
            className="cursor-pointer transition-opacity duration-200 hover:opacity-70"
          >
            Work
          </Link>
          <Link
            href="/about"
            className="cursor-pointer transition-opacity duration-200 hover:opacity-70"
          >
            Path
          </Link>
        </nav>

        <Link
          href="/"
          className="pointer-events-auto font-display text-[13px] font-semibold uppercase tracking-[0.35em] text-mist md:text-sm"
        >
          Rafhan
        </Link>

        <nav className="pointer-events-auto flex items-center gap-6 text-[11px] font-medium uppercase tracking-[0.22em] text-mist/90 md:gap-8">
          <Link
            href="/about"
            className="cursor-pointer transition-opacity duration-200 hover:opacity-70"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="cursor-pointer transition-opacity duration-200 hover:opacity-70"
          >
            Contact
          </Link>
          <span className="hidden text-mist/60 sm:inline" aria-hidden>
            EN
          </span>
        </nav>
      </div>
    </header>
  )
}
