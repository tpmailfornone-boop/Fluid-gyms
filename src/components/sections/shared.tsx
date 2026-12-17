import type { ReactNode } from 'react'
import FadeContent from '@/components/ui/FadeContent'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { useLite } from '@/hooks/useLite'

export function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-5 py-20 md:px-8 md:py-32 ${className}`}>
      {children}
    </section>
  )
}

export function Heading({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: string }) {
  const lite = useLite()
  return (
    <FadeContent effect={lite ? 'fade' : 'focus'} blur={!lite} duration={lite ? 0.6 : 0.9}>
      <div className="mb-10 max-w-2xl md:mb-16">
        <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-lime">
          <span className="h-px w-8 bg-lime" />
          {eyebrow}
        </p>
        <h2 className="display text-5xl md:text-7xl">{title}</h2>
        {lead && <p className="mt-5 text-base leading-relaxed text-mute md:text-lg">{lead}</p>}
      </div>
    </FadeContent>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-ember/40 bg-ember/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-ember">
      {children}
    </span>
  )
}

/** Spotlight-on-hover card on desktop; a plain div in lite mode (no pointer tracking or canvas). */
export function Card({ spotlightColor, className = '', children }: { spotlightColor: string; className?: string; children: ReactNode }) {
  const lite = useLite()
  if (lite) return <div className={className}>{children}</div>
  return (
    <SpotlightCard spotlightColor={spotlightColor} className={className}>
      {children}
    </SpotlightCard>
  )
}
