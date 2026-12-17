import { ArrowRight, MessageCircle, Star } from 'lucide-react'
import GradientText from '@/components/ui/GradientText'
import SplitText from '@/components/ui/SplitText'
import { GYM, WHATSAPP_TRIAL } from '@/data/gym'
import { useLite } from '@/hooks/useLite'
import { useOpenNow } from '@/hooks/useOpenNow'

export default function Hero() {
  const { open, label } = useOpenNow()
  const lite = useLite()
  const dot = open ? 'bg-brand' : 'bg-flame'
  const chip =
    'flex items-center gap-2 rounded-full border border-white/12 bg-ink/55 px-3.5 py-1.5 text-xs font-semibold text-bone/90 backdrop-blur-md'

  return (
    <section id="top" className={`relative flex min-h-[100svh] items-end overflow-hidden pt-16 ${lite ? '' : 'grain'}`}>
      <img
        src="/photos/hero-floor.webp"
        alt="The training floor at FLUID Gym, Lajpat Nagar, with treadmills and cardio equipment"
        width={1600}
        height={1068}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
      />
      <div
        className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(5,7,12,0.97)_0%,rgba(5,7,12,0.9)_38%,rgba(5,7,12,0.45)_70%,rgba(5,7,12,0.3)_100%)] lg:block"
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/65 to-ink lg:hidden" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" aria-hidden />
      <div
        className="absolute inset-0 opacity-70"
        aria-hidden
        style={{
          background:
            'radial-gradient(45% 40% at 8% 20%, rgba(47,107,255,0.24), transparent 70%), radial-gradient(35% 30% at 95% 90%, rgba(240,68,56,0.18), transparent 70%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-32 pt-12 md:px-8 md:py-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-7 flex flex-wrap items-center gap-2.5">
              <span className={chip}>
                <span className="relative flex h-2 w-2">
                  {!lite && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dot} opacity-70`} />}
                  <span className={`relative inline-flex h-2 w-2 rounded-full ${dot}`} />
                </span>
                {label}
              </span>
              <span className={chip}>
                <Star size={13} className="fill-brand text-brand" />
                {GYM.rating} on Google · {GYM.reviewCount} reviews
              </span>
              <span className={`${chip} hidden sm:flex`}>Lajpat Nagar II</span>
            </div>

            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.3em] text-ice/90">
              FLUID Active Fitness · Since {GYM.since}
            </p>

            <h1 className="sr-only">FLUID Gym, Lajpat Nagar: train hard, move fluid</h1>
            <div aria-hidden className="display text-[clamp(3rem,12vw,4.4rem)] leading-[0.9] lg:text-[clamp(4rem,8.6vw,7.6rem)]">
              <SplitText text="Train hard." tag="p" splitType={lite ? 'words' : 'chars'} textAlign="left" trigger="load" delay={28} duration={0.9} />
              {lite ? (
                <p className="bg-gradient-to-r from-ice via-white to-brand bg-clip-text text-transparent">Move fluid.</p>
              ) : (
                <GradientText colors={['#8bd3ff', '#ffffff', '#2f6bff', '#8bd3ff']} animationSpeed={7}>
                  Move fluid.
                </GradientText>
              )}
            </div>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-bone/75 md:text-lg">
              A full floor of strength and cardio equipment on Jal Vayu Vihar Road. Certified trainers,
              <span className="text-bone"> 17 hours a day, six days a week.</span>
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#trial"
                className="group flex items-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-extrabold text-white shadow-[0_10px_40px_rgba(47,107,255,0.35)] transition-transform hover:scale-[1.03] active:scale-95"
              >
                Book a free trial <ArrowRight size={18} strokeWidth={3} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#gallery"
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-bone backdrop-blur-md transition-colors hover:border-ice hover:text-ice"
              >
                See the floor
              </a>
              <a
                href={WHATSAPP_TRIAL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-1 py-2 text-sm font-semibold text-bone/65 transition-colors hover:text-bone"
              >
                <MessageCircle size={16} /> or WhatsApp us
              </a>
            </div>

            <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-bone/55">
              <span>Lajpat Nagar II, New Delhi</span>
              <span className="h-1 w-1 rounded-full bg-bone/30" />
              <span>Mon–Sat · 6 AM – 11 PM</span>
              <span className="h-1 w-1 rounded-full bg-bone/30" />
              <span>No card needed for the trial</span>
            </p>
          </div>

          <div className="hidden justify-end lg:flex">
            <div className="mb-14 w-full max-w-xs rounded-3xl border border-white/12 bg-ink/55 p-6 backdrop-blur-xl">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-ice">Inside the gym</p>
              <p className="mt-3 text-sm leading-relaxed text-bone/80">
                Strength machines, a full cardio line, free weights and a stretching floor — all on one level.
              </p>
              <a href="#gallery" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-bone hover:text-ice">
                See the real photos <ArrowRight size={15} />
              </a>
              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-bone/55">
                <Star size={13} className="fill-brand text-brand" />
                Rated {GYM.rating} by {GYM.reviewCount} members on Google
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
