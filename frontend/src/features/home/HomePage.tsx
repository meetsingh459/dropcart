import { useState } from 'react'
import { Link } from 'react-router'
import { Countdown } from './Countdown'
import { DropArtwork } from './DropArtwork'
import { nextDropTime, previewDrop } from './nextDrop'

const priceFormat = new Intl.NumberFormat(undefined, { style: 'currency', currency: previewDrop.currency })
const openFormat = new Intl.DateTimeFormat(undefined, { weekday: 'long', hour: 'numeric', minute: '2-digit' })

export function HomePage() {
  const [target] = useState(() => nextDropTime())

  return (
    <section aria-labelledby="hero-title" className="grid items-center gap-10 py-section lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-chip bg-lime px-3 py-1 text-label font-bold uppercase text-ink">Preview</span>
          <span className="text-label font-semibold uppercase text-muted">
            Next drop · <span className="numeric">#{previewDrop.number}</span>
          </span>
        </div>

        <h1 id="hero-title" className="mt-6 font-display text-hero font-black uppercase">
          Night
          <br />
          Shift<span className="text-lime">.</span>
        </h1>

        <p className="mt-6 max-w-md text-lg text-muted">
          {previewDrop.piece}. One colour, one run, no restock. Placeholder content: real drops arrive in a later step.
        </p>

        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          <div>
            <dt className="text-label font-semibold uppercase text-muted">Price</dt>
            <dd className="numeric mt-1 text-2xl font-semibold">{priceFormat.format(previewDrop.price)}</dd>
          </div>
          <div>
            <dt className="text-label font-semibold uppercase text-muted">Stock</dt>
            <dd className="numeric mt-1 text-2xl font-semibold">
              {previewDrop.stock} <span className="text-base text-muted">units</span>
            </dd>
          </div>
          <div>
            <dt className="text-label font-semibold uppercase text-muted">Opens</dt>
            <dd className="mt-1 text-2xl font-semibold">{openFormat.format(target)}</dd>
          </div>
        </dl>

        <div className="mt-8 max-w-md">
          <Countdown target={target} />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/drops"
            className="rounded-chip bg-lime px-6 py-3 font-semibold text-ink transition duration-quick ease-snap hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_var(--color-paper)]"
          >
            About drops
          </Link>
          <Link
            to="/shop"
            className="rounded-chip border border-line px-6 py-3 font-semibold transition duration-quick ease-snap hover:border-paper"
          >
            Browse the shop
          </Link>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-md transition duration-quick ease-snap hover:-rotate-1 lg:max-w-none">
        <DropArtwork />
      </div>
    </section>
  )
}
