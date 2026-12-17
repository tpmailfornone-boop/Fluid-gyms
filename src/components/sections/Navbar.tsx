import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { GYM } from '@/data/gym'

const LINKS = [
  ['Facilities', '#facilities'],
  ['Programs', '#programs'],
  ['Plans', '#plans'],
  ['Trainers', '#trainers'],
  ['Visit', '#visit'],
] as const

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-line bg-ink/95 lg:bg-ink/80 lg:backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Main">
        <a href="#top" className="display flex items-baseline gap-1 text-3xl">
          FLUID<span className="text-lime">.</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="text-sm font-semibold text-bone/70 transition-colors hover:text-lime">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`tel:${GYM.phoneTel}`}
          className="flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-bold text-ink transition-transform hover:scale-105"
        >
          <Phone size={15} strokeWidth={2.5} />
          <span className="hidden sm:inline">{GYM.phoneDisplay}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </nav>
    </header>
  )
}
