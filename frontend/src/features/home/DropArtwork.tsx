/** Placeholder artwork for the preview drop: a boxy hoodie drawn in SVG. Purely decorative. */
export function DropArtwork() {
  return (
    <svg viewBox="0 0 400 440" role="img" aria-label="Illustration of an oversized black hoodie with a lime chest stripe" className="h-auto w-full">
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="var(--color-line)" strokeWidth="1" />
        </pattern>
        <linearGradient id="shade" x1="0" x2="1">
          <stop offset="0" stopColor="#1d1d20" />
          <stop offset="1" stopColor="#101012" />
        </linearGradient>
      </defs>

      <rect width="400" height="440" rx="8" fill="var(--color-ink-raised)" />
      <rect width="400" height="440" rx="8" fill="url(#grid)" opacity="0.7" />

      {/* Hood */}
      <path d="M150 92c0-34 22-56 50-56s50 22 50 56l-14 18h-72z" fill="#18181b" stroke="var(--color-line)" strokeWidth="2" />
      {/* Body and sleeves */}
      <path
        d="M140 96l-62 34-34 150 44 14 26-104 4 196h164l4-196 26 104 44-14-34-150-62-34c-12 22-34 34-60 34s-48-12-60-34z"
        fill="url(#shade)"
        stroke="#2f2f34"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Kangaroo pocket */}
      <path d="M150 300h100l14 52H136z" fill="none" stroke="#2f2f34" strokeWidth="2" />
      {/* Drawstrings */}
      <path d="M186 118v52M214 118v44" stroke="var(--color-paper)" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      {/* Lime chest stripe */}
      <rect x="118" y="214" width="164" height="18" fill="var(--color-lime)" />
      <text x="200" y="227.5" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" letterSpacing="3" fill="var(--color-ink)">
        DROP · 001
      </text>

      {/* Sticker */}
      <g transform="translate(318 66) rotate(12)">
        <circle r="40" fill="var(--color-lime)" />
        <text y="-6" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700" letterSpacing="2" fill="var(--color-ink)">
          ONLY
        </text>
        <text y="16" textAnchor="middle" fontFamily="var(--font-display)" fontSize="24" fontWeight="900" fill="var(--color-ink)">
          250
        </text>
      </g>

      {/* Spec tag */}
      <g fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-muted)" letterSpacing="1.5">
        <text x="20" y="420">SKU DC-001-BLK</text>
        <text x="380" y="420" textAnchor="end">
          480 GSM
        </text>
      </g>
    </svg>
  )
}
