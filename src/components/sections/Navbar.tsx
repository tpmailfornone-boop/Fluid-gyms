import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import Logo from '@/components/Brand'
import { GYM } from '@/data/gym'

const LINKS = [
  ['The floor', '#gallery'],
  ['Facilities', '#facilities'],
  ['Programs', '#programs'],
  ['Plans', '#plans'],
  ['Coaches', '#trainers'],
  ['Visit', '#visit'],
] as const

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menu ? 'border-b border-line bg-ink/95 lg:bg-ink/85 lg:backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <a
        href="#trial"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to free trial
      </a>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8" aria-label="Main">
        <a href="#top" aria-label={`${GYM.brand}, home`} className="shrink-0">
          <Logo />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="text-sm font-semibold text-bone/70 transition-colors hover:text-ice">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${GYM.phoneTel}`}
            aria-label={`Call ${GYM.phoneDisplay}`}
            className="hidden h-10 items-center justify-center rounded-full border border-line px-4 text-bone transition-colors hover:border-ice hover:text-ice sm:flex sm:gap-2"
          >
            <Phone size={15} strokeWidth={2.5} />
            <span className="hidden text-sm font-bold sm:inline">{GYM.phoneDisplay}</span>
          </a>
          <a
            href="#trial"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-brand sm:flex px-4 py-2.5 text-sm font-extrabold text-white transition-transform hover:scale-[1.03]"
          >
            Free trial <ArrowUpRight size={15} strokeWidth={3} />
          </a>
          <button
            type="button"
            onClick={() => setMenu((open) => !open)}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-bone lg:hidden"
          >
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menu && (
        <div id="mobile-menu" className="lg:hidden">
          <div className="absolute inset-x-0 top-16 h-dvh bg-ink/70" onClick={() => setMenu(false)} aria-hidden />
          <ul className="relative max-h-[calc(100dvh-9rem)] overflow-y-auto border-t border-line bg-ink px-5 py-2">
            {LINKS.map(([label, href]) => (
              <li key={href} className="border-b border-line/60 last:border-0">
                <a
                  href={href}
                  onClick={() => setMenu(false)}
                  className="display flex items-center justify-between py-3.5 text-2xl text-bone active:text-ice"
                >
                  {label}
                  <ArrowUpRight size={18} className="text-brand" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
