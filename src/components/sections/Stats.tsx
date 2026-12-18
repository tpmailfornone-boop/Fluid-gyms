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
    <Section className="!py-10 md:!py-20">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col bg-surface px-3 py-7 text-center md:px-6 md:py-10">
            <dt className="order-2 mt-2 text-xs font-bold uppercase tracking-[0.2em] text-mute">{s.label}</dt>
            <dd className="display whitespace-nowrap text-5xl text-brand md:text-6xl lg:text-8xl">
              <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} duration={2} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
