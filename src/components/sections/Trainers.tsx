import { ArrowRight, MessageCircle } from 'lucide-react'
import FadeContent from '@/components/ui/FadeContent'
import { COACHING, waLink } from '@/data/gym'
import { Heading, Section } from './shared'

const PT_LINK = waLink('Hi FLUID Gym, I would like to ask about personal training and a trainer intro on my first visit.')

export default function Trainers() {
  return (
    <Section id="trainers">
      <Heading
        eyebrow="Coaching"
        title={
          <>
            Certified. <span className="text-flame">Supportive.</span>
          </>
        }
        lead="Reviewers consistently mention the trainers. Ask for an intro on your first visit — they will walk you through the floor and the machines."
      />

      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <FadeContent effect="fade" stagger={0.1} duration={0.7} className="grid gap-4">
          {COACHING.map((item, i) => (
            <article key={item.title} className="flex gap-5 rounded-3xl border border-line bg-surface p-6 md:p-7">
              <span className="display shrink-0 text-4xl leading-none text-brand/70">0{i + 1}</span>
              <div>
                <h3 className="display text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-mute">{item.body}</p>
              </div>
            </article>
          ))}
          <a
            href={PT_LINK}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-4 rounded-3xl border border-brand/40 bg-brand/10 px-6 py-5 text-sm font-bold text-ice transition-colors hover:bg-brand/15"
          >
            <span className="flex items-center gap-2">
              <MessageCircle size={17} /> Ask about personal training
            </span>
            <ArrowRight size={17} />
          </a>
        </FadeContent>

        <FadeContent effect="fade" className="relative min-h-[320px] overflow-hidden rounded-3xl border border-line">
          <img
            src="/photos/strength.webp"
            alt="A trainer's view of the strength zone at FLUID Gym"
            width={1000}
            height={667}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-ice">On the floor</p>
            <p className="display mt-2 max-w-xs text-3xl text-white md:text-4xl">Someone is always within reach.</p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-bone/65">
              Machine setup, a spot, or a second opinion on your form — just ask.
            </p>
          </div>
        </FadeContent>
      </div>
    </Section>
  )
}
