import { lazy, Suspense } from 'react'
import { useLite } from '@/hooks/useLite'

const ScrollVelocity = lazy(() => import('@/components/ui/ScrollVelocity'))

const ROWS = ['Strength · Cardio · Free weights · Conditioning ·', 'Open 6 AM – 11 PM · Six days a week · Lajpat Nagar II ·']

/** Compositor-only CSS marquee (transform animation) for lite mode. */
function CssRow({ text, reverse }: { text: string; reverse?: boolean }) {
  const copy = Array.from({ length: 3 }, () => `${text} `).join('')
  return (
    <div className="marquee-mask overflow-hidden">
      <div className={`marquee-track display text-5xl text-bone/90 ${reverse ? 'reverse' : ''}`}>
        <span className="whitespace-pre pr-8">{copy}</span>
        <span className="whitespace-pre pr-8" aria-hidden>{copy}</span>
      </div>
    </div>
  )
}

export default function Marquee() {
  const lite = useLite()
  return (
    <div className="relative border-y border-line bg-surface py-5 md:py-6" aria-hidden>
      {lite ? (
        <div className="space-y-1">
          <CssRow text={ROWS[0]} />
          <CssRow text={ROWS[1]} reverse />
        </div>
      ) : (
        <Suspense fallback={<div className="h-40" />}>
          <ScrollVelocity texts={ROWS} velocity={55} className="display text-5xl text-bone/90 md:text-7xl" fadeEdges gap={40} />
        </Suspense>
      )}
    </div>
  )
}
