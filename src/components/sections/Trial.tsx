import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Check, CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { GYM, waLink } from '@/data/gym'
import { normalisePhone, saveLead } from '@/lib/leads'

const GOALS = ['Fat loss', 'Strength', 'General fitness', 'Personal training'] as const
const TIMES = ['Morning · 6–10 AM', 'Afternoon · 12–4 PM', 'Evening · 6–11 PM'] as const

export default function Trial() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [goal, setGoal] = useState<string>(GOALS[0])
  const [time, setTime] = useState<string>(TIMES[2])
  const [error, setError] = useState('')
  const [done, setDone] = useState<{ href: string; firstName: string } | null>(null)

  const doneRef = useRef<HTMLDivElement>(null)

  // The confirmation is much shorter than the form, so on phones it lands above the screen.
  useEffect(() => {
    const panel = doneRef.current
    if (done && panel && panel.getBoundingClientRect().top < 64) panel.scrollIntoView({ block: 'start' })
  }, [done])

  function submit(e: FormEvent) {
    e.preventDefault()
    const cleanName = name.trim()
    if (cleanName.length < 2) {
      setError('Please add your name.')
      return
    }
    const local = normalisePhone(phone)
    if (!local) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }
    setError('')
    saveLead({ name: cleanName, phone: `+91 ${local}`, goal, time })
    const message = [
      "Hi FLUID Gym, I'd like to book a free trial.",
      `Name: ${cleanName}`,
      `Phone: +91 ${local}`,
      `Goal: ${goal}`,
      `Preferred time: ${time}`,
    ].join('\n')
    const href = waLink(message)
    window.open(href, '_blank', 'noopener,noreferrer')
    setDone({ href, firstName: cleanName.split(' ')[0] })
  }

  return (
    <section id="trial" className="relative overflow-hidden border-y border-line bg-surface">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            'radial-gradient(50% 60% at 8% 20%, rgba(47,107,255,0.16), transparent 70%), radial-gradient(40% 50% at 92% 80%, rgba(240,68,56,0.1), transparent 70%)',
        }}
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-12 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-ice">
            <span className="h-px w-8 bg-ice" /> Free trial
          </p>
          <h2 className="display text-5xl md:text-7xl">
            One session. <span className="text-brand">No card. No pressure.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mute">
            Tell us what you're training for. We'll reply on WhatsApp and set up a trial session with a
            walkthrough of the floor.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <ul className="space-y-4">
              {[
                'Reply on WhatsApp during gym hours',
                'Bring shoes and a towel — that is it',
                'See the floor before you decide',
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-bone/85">
                  <Check size={18} className="mt-0.5 shrink-0 text-brand" strokeWidth={3} />
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-line bg-ink/40 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-mute">Prefer to talk?</p>
              <a href={`tel:${GYM.phoneTel}`} className="mt-2 flex items-center gap-2 text-xl font-extrabold text-bone hover:text-ice">
                <Phone size={18} /> {GYM.phoneDisplay}
              </a>
              <p className="mt-2 text-xs text-mute">Open Mon–Sat, 6 AM – 11 PM · Sunday closed</p>
            </div>
          </div>

          <div className="order-1 rounded-3xl border border-line bg-ink/70 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur md:p-8 lg:order-2">
            {done ? (
              <div ref={doneRef} className="flex h-full flex-col justify-center py-4 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand/15 text-brand">
                  <CheckCircle2 size={34} />
                </span>
                <h3 className="display mt-5 text-4xl">You're one tap away, {done.firstName}.</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-mute">
                  WhatsApp should be open with your details. Tap send and the gym will take it from there.
                </p>
                <div className="mt-7 flex flex-col gap-3">
                  <a
                    href={done.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-[#052e16]"
                  >
                    <MessageCircle size={17} /> Open WhatsApp again
                  </a>
                  <a
                    href={`tel:${GYM.phoneTel}`}
                    className="flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-bold text-bone hover:border-ice hover:text-ice"
                  >
                    <Phone size={16} /> Call the gym instead
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setDone(null)
                      setName('')
                      setPhone('')
                      setError('')
                    }}
                    className="mt-1 text-xs font-semibold text-mute underline underline-offset-4 hover:text-bone"
                  >
                    Send another request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="display text-3xl md:text-4xl">Claim your free trial</h3>
                  <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-brand/30 bg-brand/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-ice">
                    <ShieldCheck size={12} /> No spam
                  </span>
                </div>

                <div className="mt-6 grid gap-4">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-mute">Your name</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      placeholder="e.g. Rohan"
                      className="w-full rounded-xl border border-line bg-surface px-4 py-3.5 text-base text-bone placeholder:text-mute/50 focus:border-brand focus:outline-none lg:text-sm"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-mute">Mobile number</span>
                    <div className="flex items-center rounded-xl border border-line bg-surface focus-within:border-brand">
                      <span className="pl-4 text-sm font-semibold text-mute">+91</span>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        placeholder="98765 43210"
                        className="w-full bg-transparent px-3 py-3.5 text-base text-bone placeholder:text-mute/50 focus:outline-none lg:text-sm"
                      />
                    </div>
                  </label>

                  <fieldset>
                    <legend className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-mute">What are you training for?</legend>
                    <div className="flex flex-wrap gap-2">
                      {GOALS.map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGoal(g)}
                          aria-pressed={goal === g}
                          className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors ${
                            goal === g
                              ? 'border-brand bg-brand/15 text-ice'
                              : 'border-line bg-surface text-bone/70 hover:border-mute/60'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-mute">Preferred time</legend>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {TIMES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTime(t)}
                          aria-pressed={time === t}
                          className={`rounded-xl border px-3 py-3 text-xs font-semibold transition-colors ${
                            time === t
                              ? 'border-brand bg-brand/15 text-ice'
                              : 'border-line bg-surface text-bone/70 hover:border-mute/60'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>

                {error && (
                  <p role="alert" className="mt-4 rounded-lg border border-flame/30 bg-flame/10 px-3 py-2 text-xs font-semibold text-flame">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(47,107,255,0.3)] transition-transform hover:scale-[1.01] active:scale-[0.99]"
                >
                  Send on WhatsApp <ArrowRight size={17} strokeWidth={3} />
                </button>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-mute">
                  Opens WhatsApp with your details filled in. You send the message — nothing goes out until you tap send.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
