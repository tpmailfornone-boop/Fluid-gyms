import { useState } from 'react'
import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { PLANS, waLink } from '@/data/gym'
import { Heading, Section } from './shared'

const NOTES = ['Try it for a month', 'Three months, one payment', 'One payment for the year']

export default function Plans() {
  const [selected, setSelected] = useState(1)
  const plan = PLANS[selected]

  return (
    <Section id="plans">
      <Heading
        eyebrow="Membership"
        title={
          <>
            Simple plans. <span className="text-brand">Straight answers.</span>
          </>
        }
        lead="Monthly, quarterly or annual. Rates move with seasonal offers, so we send the current chart instead of an old number."
      />

      <div className="overflow-hidden rounded-3xl border border-line bg-surface">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 md:p-10">
            <h3 className="display text-3xl md:text-4xl">How long do you want to train?</h3>
            <p className="mt-2 text-sm text-mute">Pick a duration. We will send the exact rate on WhatsApp.</p>

            <div className="mt-7 space-y-3" role="radiogroup" aria-label="Membership duration">
              {PLANS.map((p, i) => {
                const active = i === selected
                return (
                  <button
                    key={p.name}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelected(i)}
                    className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-colors ${
                      active
                        ? 'border-brand bg-brand/10'
                        : 'border-line bg-ink/40 hover:border-mute/50'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          active ? 'border-brand bg-brand text-white' : 'border-line text-transparent'
                        }`}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-bone">{p.name}</span>
                        <span className="text-xs text-mute">{NOTES[i]}</span>
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-mute">{p.per}</span>
                  </button>
                )
              })}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-mute">
              Not sure? Message us with your goal and we will suggest the shortest plan that makes sense.
            </p>
          </div>

          <div className="border-t border-line bg-surface-2 p-6 md:p-10 lg:border-l lg:border-t-0">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-ice">Your plan</p>
            <h4 className="display mt-2 text-3xl">{plan.name} membership</h4>

            <ul className="mt-6 space-y-3">
              {plan.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm text-bone/85">
                  <Check size={16} className="mt-0.5 shrink-0 text-brand" strokeWidth={3} />
                  {perk}
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-2xl border border-brand/30 bg-brand/10 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ice">Current rate</p>
              <p className="mt-1 text-sm text-bone/80">
                Sent on WhatsApp with the current offer — no outdated prices on the page.
              </p>
            </div>

            <a
              href={waLink(`Hi FLUID Gym, please share the current ${plan.name.toLowerCase()} membership rate and any offers.`)}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-sm font-extrabold text-white transition-transform hover:scale-[1.02]"
            >
              <MessageCircle size={16} /> Get the {plan.name.toLowerCase()} rate <ArrowRight size={15} strokeWidth={3} />
            </a>
            <p className="mt-3 text-center text-[11px] text-mute">Replies during gym hours · Mon–Sat, 6 AM – 11 PM</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
