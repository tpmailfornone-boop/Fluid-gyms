import { ArrowRight, MapPin, Star } from 'lucide-react'
import Aurora from '@/components/ui/Aurora'
import ShinyText from '@/components/ui/ShinyText'
import SplitText from '@/components/ui/SplitText'
import StarBorder from '@/components/ui/StarBorder'
import GradientText from '@/components/ui/GradientText'
import { GYM } from '@/data/gym'
import { useOpenNow } from '@/hooks/useOpenNow'

export default function Hero() {
  const { open, label } = useOpenNow()

  return (
    <section id="top" className="grain relative flex min-h-svh items-center overflow-hidden pt-16">
      <div className="absolute inset-0 opacity-95" aria-hidden>
        <Aurora colorStops={['#c6ff00', '#ff5a1f', '#0b3d2e']} amplitude={1.1} blend={0.6} speed={0.7} dpr={1} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/5 via-ink/30 to-ink" aria-hidden />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-20 md:px-8">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
            <span className={`relative flex h-2 w-2`}>
              <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${open ? 'bg-lime' : 'bg-ember'} opacity-70`} />
              <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? 'bg-lime' : 'bg-ember'}`} />
            </span>
            {label}
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
            <Star size={13} className="fill-lime text-lime" />
            {GYM.rating} on Google · {GYM.reviewCount} reviews
          </span>
        </div>

        <h1 className="sr-only">FLUID Gym, Lajpat Nagar: train hard, move fluid</h1>
        <div aria-hidden className="display text-[clamp(3.5rem,13vw,11rem)]">
          <SplitText text="Train hard." tag="p" splitType="chars" trigger="load" delay={30} duration={0.9} />
          <GradientText colors={['#c6ff00', '#e8ff7a', '#ff5a1f', '#c6ff00']} animationSpeed={6}>
            Move fluid.
          </GradientText>
        </div>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-bone/75 md:text-xl">
          <ShinyText text="Modern equipment, certified trainers and a floor built for real progress, in the heart of Lajpat Nagar." color="#c9ccd1" shineColor="#ffffff" speed={4} />
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <StarBorder as="a" href={GYM.whatsapp} target="_blank" rel="noreferrer" color="#c6ff00" backgroundColor="#c6ff00" textColor="#07080a" radius={999}>
            <span className="flex items-center gap-2 px-3 py-1 text-base font-extrabold">
              Book a free trial <ArrowRight size={18} strokeWidth={3} />
            </span>
          </StarBorder>
          <a
            href={GYM.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-line bg-surface/60 px-6 py-3.5 text-sm font-bold backdrop-blur transition-colors hover:border-lime hover:text-lime"
          >
            <MapPin size={16} /> Lajpat Nagar II, New Delhi
          </a>
        </div>
      </div>
    </section>
  )
}
