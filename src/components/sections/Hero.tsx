import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, Star } from 'lucide-react'
import ShinyText from '@/components/ui/ShinyText'
import SplitText from '@/components/ui/SplitText'
import StarBorder from '@/components/ui/StarBorder'
import GradientText from '@/components/ui/GradientText'
import { GYM } from '@/data/gym'
import { useLite } from '@/hooks/useLite'
import { useOpenNow } from '@/hooks/useOpenNow'

const Aurora = lazy(() => import('@/components/ui/Aurora'))

const GLOW =
  'radial-gradient(60% 50% at 15% 0%, rgba(198,255,0,0.26), transparent 70%), radial-gradient(55% 45% at 95% 8%, rgba(255,90,31,0.30), transparent 70%)'

function Background({ lite }: { lite: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || lite) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [lite])

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden style={{ background: GLOW }}>
      {!lite && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-95">
            <Aurora colorStops={['#c6ff00', '#ff5a1f', '#0b3d2e']} amplitude={1.1} blend={0.6} speed={0.7} dpr={1} paused={!inView} />
          </div>
        </Suspense>
      )}
    </div>
  )
}

export default function Hero() {
  const { open, label } = useOpenNow()
  const lite = useLite()
  const dot = open ? 'bg-lime' : 'bg-ember'
  const chip = 'rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-xs font-semibold lg:bg-surface/70 lg:backdrop-blur'

  return (
    <section id="top" className={`relative flex min-h-svh items-center overflow-hidden pt-16 ${lite ? '' : 'grain'}`}>
      <Background lite={lite} />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/5 via-ink/30 to-ink" aria-hidden />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className={`flex items-center gap-2 ${chip}`}>
            <span className="relative flex h-2 w-2">
              {!lite && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dot} opacity-70`} />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${dot}`} />
            </span>
            {label}
          </span>
          <span className={`flex items-center gap-1.5 ${chip}`}>
            <Star size={13} className="fill-lime text-lime" />
            {GYM.rating} on Google · {GYM.reviewCount} reviews
          </span>
        </div>

        <h1 className="sr-only">FLUID Gym, Lajpat Nagar: train hard, move fluid</h1>
        <div aria-hidden className="display text-[clamp(3.5rem,13vw,11rem)]">
          <SplitText text="Train hard." tag="p" splitType={lite ? 'words' : 'chars'} trigger="load" delay={30} duration={0.9} />
          {lite ? (
            <p className="bg-gradient-to-r from-lime via-[#e8ff7a] to-ember bg-clip-text text-transparent">Move fluid.</p>
          ) : (
            <GradientText colors={['#c6ff00', '#e8ff7a', '#ff5a1f', '#c6ff00']} animationSpeed={6}>
              Move fluid.
            </GradientText>
          )}
        </div>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-bone/75 md:text-xl">
          {lite ? (
            'Modern equipment, certified trainers and a floor built for real progress, in the heart of Lajpat Nagar.'
          ) : (
            <ShinyText text="Modern equipment, certified trainers and a floor built for real progress, in the heart of Lajpat Nagar." color="#c9ccd1" shineColor="#ffffff" speed={4} />
          )}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {lite ? (
            <a href={GYM.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-lime px-7 py-4 text-base font-extrabold text-ink active:scale-95">
              Book a free trial <ArrowRight size={18} strokeWidth={3} />
            </a>
          ) : (
            <StarBorder as="a" href={GYM.whatsapp} target="_blank" rel="noreferrer" color="#c6ff00" backgroundColor="#c6ff00" textColor="#07080a" radius={999}>
              <span className="flex items-center gap-2 px-3 py-1 text-base font-extrabold">
                Book a free trial <ArrowRight size={18} strokeWidth={3} />
              </span>
            </StarBorder>
          )}
          <a
            href={GYM.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-line bg-surface/70 px-6 py-3.5 text-sm font-bold transition-colors hover:border-lime hover:text-lime lg:backdrop-blur"
          >
            <MapPin size={16} /> Lajpat Nagar II, New Delhi
          </a>
        </div>
      </div>
    </section>
  )
}
