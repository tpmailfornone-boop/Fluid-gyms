import FadeContent from '@/components/ui/FadeContent'
import { TRAINERS } from '@/data/gym'
import { Heading, Section, Tag } from './shared'

export default function Trainers() {
  return (
    <Section id="trainers">
      <Heading eyebrow="Coaching" title={<>Certified. <span className="text-ember">Supportive.</span></>} lead="Reviewers describe the trainers as certified and supportive. Real coach profiles go here." />
      <div className="mb-4">
        <Tag>Placeholder profiles</Tag>
      </div>
      <FadeContent effect="fade" stagger={0.1} duration={0.7} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {TRAINERS.map((t, i) => (
          <article key={t.name} className="group overflow-hidden rounded-3xl border border-line bg-surface">
            <div
              className="relative flex aspect-[4/5] items-center justify-center overflow-hidden"
              style={{ background: `radial-gradient(circle at 30% 20%, ${i % 2 ? 'rgba(255,90,31,0.35)' : 'rgba(198,255,0,0.3)'}, transparent 60%), #101215` }}
            >
              <span className="display text-8xl text-bone/20 transition-transform duration-500 group-hover:scale-110">{t.initials}</span>
            </div>
            <div className="p-5">
              <h3 className="display text-2xl">{t.name}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-mute">{t.role}</p>
            </div>
          </article>
        ))}
      </FadeContent>
    </Section>
  )
}
