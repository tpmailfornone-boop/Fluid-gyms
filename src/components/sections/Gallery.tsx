import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import { PHOTOS } from '@/data/gym'
import { Heading, Section } from './shared'

const NAV_BUTTON = 'flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-bone active:bg-white/10 lg:hover:bg-white/10'

/**
 * Full-screen photo viewer. A native <dialog> gives focus trapping, Escape and
 * the Android back gesture; phones can also swipe between photos.
 */
function Lightbox({ index, onStep, onClose }: { index: number; onStep: (dir: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const photo = PHOTOS[index]

  useEffect(() => {
    if (ref.current && !ref.current.open) ref.current.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  function touchStart(e: TouchEvent) {
    // Two fingers means pinch-zoom, not a swipe.
    start.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
  }

  function touchEnd(e: TouchEvent) {
    if (!start.current) return
    const dx = e.changedTouches[0].clientX - start.current.x
    const dy = e.changedTouches[0].clientY - start.current.y
    start.current = null
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) onStep(dx < 0 ? 1 : -1)
  }

  return (
    <dialog
      ref={ref}
      aria-label={photo.caption}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') onStep(1)
        if (e.key === 'ArrowLeft') onStep(-1)
      }}
      // Stops smooth scrolling from moving the page underneath on desktop.
      data-lenis-prevent
      className="m-0 h-dvh max-h-none w-full max-w-none flex-col overscroll-contain bg-ink p-0 text-bone open:flex"
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="text-sm font-bold">
          {photo.caption} <span className="ml-2 text-mute">{index + 1}/{PHOTOS.length}</span>
        </p>
        <button type="button" onClick={onClose} aria-label="Close photo" className={NAV_BUTTON}>
          <X size={20} />
        </button>
      </div>
      <div
        className="flex min-h-0 flex-1 touch-pinch-zoom items-center justify-center px-3 md:px-8"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onTouchStart={touchStart}
        onTouchEnd={touchEnd}
      >
        <img src={photo.src} alt={photo.alt} className="max-h-full w-full max-w-5xl rounded-xl object-contain" />
      </div>
      <div className="flex items-center justify-center gap-8 px-5 pb-8 pt-4">
        <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo" className={NAV_BUTTON}>
          <ArrowLeft size={20} />
        </button>
        <div className="flex gap-1.5" aria-hidden>
          {PHOTOS.map((p, i) => (
            <span key={p.src} className={`h-1.5 rounded-full ${i === index ? 'w-5 bg-brand' : 'w-1.5 bg-white/25'}`} />
          ))}
        </div>
        <button type="button" onClick={() => onStep(1)} aria-label="Next photo" className={NAV_BUTTON}>
          <ArrowRight size={20} />
        </button>
      </div>
    </dialog>
  )
}

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null)

  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((dir: number) => {
    setIndex((i) => (i === null ? null : (i + dir + PHOTOS.length) % PHOTOS.length))
  }, [])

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

      <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-4 md:auto-rows-[180px] md:gap-3 md:overflow-visible md:px-0">
        {PHOTOS.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Open photo: ${photo.caption}`}
            className={`photo-zoom group relative h-[78vw] max-h-[430px] w-[84vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-surface text-left md:h-full md:w-auto ${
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

      <p className="mt-4 flex justify-between gap-4 text-xs text-mute">
        <span>Photos from the gym's public listings.</span>
        <span className="shrink-0 font-bold text-ice md:hidden">Swipe for more →</span>
      </p>

      {index !== null && <Lightbox index={index} onStep={step} onClose={close} />}
    </Section>
  )
}
