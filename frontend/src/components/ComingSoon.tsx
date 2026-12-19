import { Link } from 'react-router'
import { Label } from './Label'

interface ComingSoonProps {
  title: string
  blurb: string
}

export function ComingSoon({ title, blurb }: ComingSoonProps) {
  return (
    <section aria-labelledby="page-title" className="py-section">
      <Label>Coming in a later step</Label>
      <h1 id="page-title" className="mt-3 font-display text-headline font-extrabold uppercase">
        {title}
      </h1>
      <p className="mt-6 max-w-prose text-lg text-muted">{blurb}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="rounded-chip bg-lime px-5 py-3 font-semibold text-ink transition duration-quick ease-snap hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_var(--color-paper)]"
        >
          See the next drop
        </Link>
        <Link
          to="/system"
          className="rounded-chip border border-line px-5 py-3 font-semibold text-paper transition duration-quick ease-snap hover:border-paper"
        >
          Check system status
        </Link>
      </div>
    </section>
  )
}
