import { ArrowUpRight, MapPin, Phone, Star } from 'lucide-react'
import Logo from '@/components/Brand'
import { GYM } from '@/data/gym'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_0.8fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mute">
              Strength, cardio and free weights in Lajpat Nagar II. Part of FLUID Active Fitness, training Delhi since {GYM.since}.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-bone/75">
              <Star size={14} className="fill-brand text-brand" />
              {GYM.rating} on Google · {GYM.reviewCount} reviews
            </div>
          </div>

          <div className="text-sm">
            <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.22em] text-mute">Find us</p>
            <p className="flex items-start gap-2 leading-relaxed text-bone/75">
              <MapPin size={15} className="mt-1 shrink-0 text-brand" />
              {GYM.address}
            </p>
            <a href={`tel:${GYM.phoneTel}`} className="mt-3 flex items-center gap-2 font-bold text-bone hover:text-ice">
              <Phone size={15} className="text-brand" /> {GYM.phoneDisplay}
            </a>
            <a
              href={GYM.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-ice hover:text-white"
            >
              Google Maps <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="text-sm">
            <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.22em] text-mute">Hours</p>
            <p className="text-bone/75">Mon–Sat</p>
            <p className="font-bold text-bone">6 AM – 11 PM</p>
            <p className="mt-2 text-bone/75">Sunday</p>
            <p className="font-bold text-bone">Closed</p>
            <a href="#trial" className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-ice hover:text-white">
              Book a free trial <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-line pt-6 text-[11px] text-mute md:flex-row">
          <p>
            © {new Date().getFullYear()} {GYM.brand}, {GYM.area}. All rights reserved.
          </p>
          <p className="max-w-lg">
            Photos from FLUID Active Fitness. Hours, address, phone and rating from the gym's public listings.
            Membership rates and offers are confirmed on WhatsApp.
          </p>
        </div>
      </div>

      <div className="pointer-events-none mx-auto max-w-7xl overflow-hidden px-5 md:px-8" aria-hidden>
        <div className="footer-mark pb-2" />
      </div>
    </footer>
  )
}
