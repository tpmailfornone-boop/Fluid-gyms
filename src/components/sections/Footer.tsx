import { GYM } from '@/data/gym'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 md:px-8">
        <p className="display text-[clamp(4rem,18vw,16rem)] leading-none text-bone/[0.06]" aria-hidden>
          FLUID<span className="text-lime/40">.</span>
        </p>
        <div className="flex flex-col justify-between gap-4 text-xs text-mute md:flex-row">
          <p>
            © {new Date().getFullYear()} {GYM.name}, {GYM.area}. {GYM.address}
          </p>
          <p className="max-w-md text-mute/80">
            Sample concept page. Prices, programs and coach profiles are placeholders; hours, address and rating come from the Google listing.
          </p>
        </div>
      </div>
    </footer>
  )
}
