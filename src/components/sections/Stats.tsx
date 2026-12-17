import CountUp from '@/components/ui/CountUp'
import { GYM } from '@/data/gym'
import { Section } from './shared'

const STATS = [
  { to: GYM.rating, decimals: 1, suffix: '★', label: 'Google rating' },
  { to: GYM.reviewCount, decimals: 0, suffix: '', label: 'Member reviews' },
  { to: 6, decimals: 0, suffix: ' days', label: 'Open every week' },
  { to: 17, decimals: 0, suffix: ' hrs', label: 'Open each day' },
]

export default function Stats() {
  return (
    <Section className="!py-16 md:!py-20">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-surface px-6 py-10 text-center">
            <dt className="order-2 mt-2 text-xs font-bold uppercase tracking-[0.2em] text-mute">{s.label}</dt>
            <dd className="display text-6xl text-brand md:text-8xl">
              <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} duration={2} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
