import Image from 'next/image'
import Link from 'next/link'

type HeroProps = {
  siteName: string
  headline: string
  subheadline: string
  imageSrc: string
  imageAlt: string
}

export function Hero({ siteName, headline, subheadline, imageSrc, imageAlt }: HeroProps) {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="hero-scrim absolute inset-0" />

      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
        <p className="reveal font-display text-[11px] font-medium uppercase tracking-[0.4em] text-mist/80 md:text-xs">
          {siteName}
        </p>
        <h1 className="reveal-delay mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-mist text-balance md:text-6xl lg:text-7xl">
          {headline}
        </h1>
        <p className="reveal-delay mt-6 max-w-xl text-sm leading-relaxed text-mist/80 md:text-base">
          {subheadline}
        </p>
        <div className="reveal-delay mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/journeys"
            className="cursor-pointer border border-mist/80 bg-mist px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition-colors duration-200 hover:bg-transparent hover:text-mist"
          >
            Enter the journeys
          </Link>
          <Link
            href="/about"
            className="cursor-pointer border border-mist/40 px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-mist transition-colors duration-200 hover:border-mist"
          >
            Who I am
          </Link>
        </div>
      </div>
    </section>
  )
}
