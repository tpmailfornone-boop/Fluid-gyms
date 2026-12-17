import { Check } from 'lucide-react'
import FadeContent from '@/components/ui/FadeContent'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { GYM, PLANS } from '@/data/gym'
import { Heading, Section, Tag } from './shared'

export default function Plans() {
  return (
    <Section id="plans">
      <Heading eyebrow="Membership" title={<>Simple plans. <span className="text-lime">No excuses.</span></>} lead="Membership is required to train. Cards, debit and NFC mobile payments accepted." />
      <div className="mb-4">
        <Tag>Sample pricing, confirm with the gym</Tag>
      </div>
      <FadeContent effect="fade" stagger={0.12} duration={0.8} className="grid items-stretch gap-5 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <SpotlightCard
            key={plan.name}
            spotlightColor={plan.featured ? 'rgba(198,255,0,0.3)' : 'rgba(255,90,31,0.2)'}
            className={`relative flex h-full flex-col rounded-3xl border p-8 ${plan.featured ? 'border-lime bg-surface-2' : 'border-line bg-surface'}`}
          >
            {plan.featured && (
              <span className="absolute right-5 top-5 rounded-full bg-lime px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-ink">Most popular</span>
            )}
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-mute">{plan.name}</h3>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="display text-7xl">{plan.price}</span>
              <span className="text-sm text-mute">{plan.per}</span>
            </p>
            <ul className="my-8 space-y-3">
              {plan.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm text-bone/85">
                  <Check size={16} className="mt-0.5 shrink-0 text-lime" strokeWidth={3} />
                  {perk}
                </li>
              ))}
            </ul>
            <a
              href={GYM.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={`mt-auto rounded-full px-6 py-3.5 text-center text-sm font-extrabold transition-transform hover:scale-[1.03] ${
                plan.featured ? 'bg-lime text-ink' : 'border border-line text-bone hover:border-lime hover:text-lime'
              }`}
            >
              Enquire on WhatsApp
            </a>
          </SpotlightCard>
        ))}
      </FadeContent>
    </Section>
  )
}
