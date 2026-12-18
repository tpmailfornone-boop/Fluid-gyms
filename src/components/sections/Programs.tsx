import { lazy, Suspense } from 'react'
import { Dumbbell, Flame, HeartPulse, Rocket, UserRound } from 'lucide-react'
import type { MagicBentoItem } from '@/components/ui/MagicBento'
import { PROGRAMS } from '@/data/gym'
import { useLite } from '@/hooks/useLite'
import { Heading, Section } from './shared'

const MagicBento = lazy(() => import('@/components/ui/MagicBento'))

const ICONS = [Dumbbell, Flame, UserRound, Rocket, HeartPulse]
const SPANS = [
  { colSpan: 2, rowSpan: 2 },
  { colSpan: 1, rowSpan: 1 },
  { colSpan: 1, rowSpan: 2 },
  { colSpan: 1, rowSpan: 1 },
  { colSpan: 4, rowSpan: 1 },
]

const items: MagicBentoItem[] = PROGRAMS.map((p, i) => {
  const Icon = ICONS[i]
  return { id: p.title, label: p.label, title: p.title, description: p.description, icon: <Icon size={22} className="text-brand" />, ...SPANS[i] }
})

/** Simple static grid for phones/tablets: no canvases, no pointer effects. */
function StaticGrid() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {PROGRAMS.map((p, i) => {
        const Icon = ICONS[i]
        return (
          <li key={p.title} className={`rounded-2xl border border-line bg-surface-2 p-5 sm:rounded-3xl sm:p-6 ${i === PROGRAMS.length - 1 ? 'sm:col-span-2' : ''}`}>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-mute sm:mb-8">
              <Icon size={20} className="text-brand" />
              {p.label}
            </div>
            <h3 className="display text-2xl sm:text-3xl">{p.title}</h3>
            <p className="mt-2 text-sm text-mute">{p.description}</p>
          </li>
        )
      })}
    </ul>
  )
}

export default function Programs() {
  const lite = useLite()
  return (
    <Section id="programs">
      <Heading
        eyebrow="Ways to train"
        title={<>Pick your <span className="text-flame">goal</span>.</>}
        lead="No class timetables to work around — the floor is open from 6 AM to 11 PM, six days a week."
      />
      {lite ? (
        <StaticGrid />
      ) : (
        <Suspense fallback={<div className="h-[560px]" />}>
          <MagicBento items={items} columns={4} rowHeight={130} glowColor="#2f6bff" enableStars particleCount={14} enableTilt />
        </Suspense>
      )}
    </Section>
  )
}
