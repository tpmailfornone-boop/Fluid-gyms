import { Dumbbell, Flame, HeartPulse, Rocket, UserRound } from 'lucide-react'
import MagicBento, { type MagicBentoItem } from '@/components/ui/MagicBento'
import { PROGRAMS } from '@/data/gym'
import { Heading, Section, Tag } from './shared'

const SPANS = [
  { colSpan: 2, rowSpan: 2 },
  { colSpan: 1, rowSpan: 1 },
  { colSpan: 1, rowSpan: 2 },
  { colSpan: 1, rowSpan: 1 },
  { colSpan: 4, rowSpan: 1 },
]

const ICONS = [Dumbbell, Flame, UserRound, Rocket, HeartPulse]

const items: MagicBentoItem[] = PROGRAMS.map((p, i) => ({
  id: p.title,
  icon: (() => { const Icon = ICONS[i]; return <Icon size={22} className="text-lime" /> })(),
  label: p.label,
  title: p.title,
  description: p.description,
  ...SPANS[i],
}))

export default function Programs() {
  return (
    <Section id="programs">
      <Heading eyebrow="Programs" title={<>Pick your <span className="text-ember">fight</span>.</>} lead="Whatever the goal, there's a track for it." />
      <div className="mb-4">
        <Tag>Sample programs</Tag>
      </div>
      <MagicBento items={items} columns={4} rowHeight={130} glowColor="#c6ff00" enableStars particleCount={14} enableTilt />
    </Section>
  )
}
