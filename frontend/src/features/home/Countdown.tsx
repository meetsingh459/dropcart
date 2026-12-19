import { useEffect, useState } from 'react'

function useNow(intervalMs = 1_000): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

function split(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000))
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor((total % 86_400) / 3_600),
    minutes: Math.floor((total % 3_600) / 60),
    seconds: total % 60,
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

export function Countdown({ target }: { target: Date }) {
  const now = useNow()
  const { days, hours, minutes, seconds } = split(target.getTime() - now)
  const units = [
    { value: days, label: 'Days' },
    { value: hours, label: 'Hrs' },
    { value: minutes, label: 'Min' },
    { value: seconds, label: 'Sec' },
  ]

  return (
    // role="timer" is not announced on every tick, so screen readers aren't flooded.
    <div role="timer" aria-label={`Drop opens in ${days} days, ${hours} hours, ${minutes} minutes`}>
      <ol className="grid grid-cols-4 gap-2 sm:gap-3" aria-hidden="true">
        {units.map((unit) => (
          <li key={unit.label} className="rounded-card border border-line bg-ink-raised px-2 py-3 text-center sm:px-4 sm:py-4">
            <span className="numeric block text-3xl font-bold tracking-tight text-paper sm:text-5xl">{pad(unit.value)}</span>
            <span className="mt-1 block text-label font-semibold uppercase text-muted">{unit.label}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
