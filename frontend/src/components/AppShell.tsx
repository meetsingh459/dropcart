import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { HealthDot } from '../features/system/HealthDot'

const NAV = [
  { to: '/shop', label: 'Shop' },
  { to: '/drops', label: 'Drops' },
  { to: '/system', label: 'System' },
] as const

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'relative block px-1 py-2.5 text-xs font-semibold uppercase tracking-wide sm:text-sm sm:tracking-wider transition-colors duration-quick ease-snap',
    "after:absolute after:inset-x-1 after:bottom-0.5 after:h-0.5 after:origin-left after:bg-lime after:transition-transform after:duration-quick after:ease-snap after:content-['']",
    isActive ? 'text-paper after:scale-x-100' : 'text-muted hover:text-paper after:scale-x-0 hover:after:scale-x-100',
  ].join(' ')

export function AppShell() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  // After client-side navigation, move focus to the new page so keyboard and
  // screen-reader users start at its content (not on the first load).
  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname
      mainRef.current?.focus()
    }
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-chip focus:bg-lime focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-3 px-gutter">
          <Link to="/" className="group flex shrink-0 items-center gap-1.5 font-display text-lg font-black sm:text-xl tracking-tighter uppercase">
            <span aria-hidden="true" className="inline-block size-3 bg-lime transition-transform duration-quick ease-snap group-hover:rotate-45" />
            DropCart
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-6">
            <nav aria-label="Main">
              <ul className="flex items-center gap-1.5 sm:gap-5">
                {NAV.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} className={navLinkClass}>
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <HealthDot />
          </div>
        </div>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1} className="mx-auto w-full max-w-page flex-1 px-gutter outline-none">
        <div key={pathname} className="animate-enter">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-2 px-gutter py-6 text-xs text-muted">
          <p>DropCart: limited drops, built step by step.</p>
          <p className="numeric">Step 00 · Foundation</p>
        </div>
      </footer>
    </div>
  )
}
