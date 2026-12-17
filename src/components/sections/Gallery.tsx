import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import { PHOTOS } from '@/data/gym'
import { Heading, Section } from './shared'

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null)

  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((dir: number) => {
    setIndex((i) => (i === null ? null : (i + dir + PHOTOS.length) % PHOTOS.length))
  }, [])

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, step])

  const active = index === null ? null : PHOTOS[index]

  return (
    <Section id="gallery">
      <Heading
        eyebrow="Inside FLUID"
        title={
          <>
            This is where <span className="text-brand">you'll train</span>.
          </>
        }
        lead="Real photos from the gym in Lajpat Nagar II — the cardio line, the strength zone, the free weights and the front desk."
      />

      <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-4 md:auto-rows-[180px] md:gap-3 md:overflow-visible md:px-0">
        {PHOTOS.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Open photo: ${photo.caption}`}
            className={`photo-zoom group relative h-[64vw] max-h-[430px] w-[82vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-surface text-left md:h-full md:w-auto ${
              photo.wide ? 'md:col-span-2' : 'md:col-span-1'
            } ${i === 0 ? 'md:row-span-2' : ''}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              width={1000}
              height={667}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
              <span className="display text-2xl text-white md:text-3xl">{photo.caption}</span>
              <span className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-ink/40 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                <Expand size={14} />
              </span>
            </span>
          </button>
        ))}
      </div>

      <p className="mt-4 text-xs text-mute">Photos from the gym's public listings. Swap in the owner's originals any time.</p>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-xl"
          style={{ top: 0 }}
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <p className="text-sm font-bold text-bone">
              {active.caption} <span className="ml-2 text-mute">{index! + 1}/{PHOTOS.length}</span>
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-bone hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center gap-3 px-3 pb-6 md:gap-6 md:px-8" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-ink/60 text-bone hover:bg-white/10"
            >
              <ArrowLeft size={18} />
            </button>
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[78vh] min-h-0 w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-ink/60 text-bone hover:bg-white/10"
            >
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="pb-5 text-center text-xs text-mute md:hidden">Use the arrows to move between photos</div>
        </div>
      )}
    </Section>
  )
}
