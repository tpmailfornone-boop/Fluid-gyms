import { ArrowUpRight, Star } from 'lucide-react'
import FadeContent from '@/components/ui/FadeContent'
import { GYM, REVIEW_THEMES } from '@/data/gym'
import { useLite } from '@/hooks/useLite'
import { Section } from './shared'

export default function Reviews() {
  const lite = useLite()
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <FadeContent effect={lite ? 'fade' : 'focus'} blur={!lite}>
          <h2 className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-ice">
            <span className="h-px w-8 bg-ice" /> Member verdict
          </h2>
          <p className="display text-[9rem] leading-none text-brand">{GYM.rating}</p>
          <div className="mt-2 flex gap-1" aria-label={`${GYM.rating} out of 5 stars`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={22} className="fill-brand text-brand" />
            ))}
          </div>
          <p className="mt-3 text-sm text-mute">{GYM.reviewCount} Google reviews</p>
          <a href={GYM.mapsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-bone hover:text-ice">
            Read them on Google <ArrowUpRight size={16} />
          </a>
        </FadeContent>
        <FadeContent effect="fade" stagger={0.12} className="grid gap-4 sm:grid-cols-3">
          {REVIEW_THEMES.map((t) => (
            <div key={t.title} className="rounded-3xl border border-line bg-surface p-6">
              <h3 className="display text-3xl">{t.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{t.body}</p>
            </div>
          ))}
        </FadeContent>
      </div>
    </Section>
  )
}
