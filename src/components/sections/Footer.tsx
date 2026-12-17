import { GYM } from '@/data/gym'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 md:px-8">
        <div className="footer-mark" aria-hidden />
        <div className="flex flex-col justify-between gap-4 text-xs text-mute md:flex-row">
          <p>
            © {new Date().getFullYear()} {GYM.name}, {GYM.area}. {GYM.address}
          </p>
          <p className="max-w-md text-mute">
            Sample concept page. Prices, programs and coach profiles are placeholders; hours, address and rating come from the Google listing.
          </p>
        </div>
      </div>
    </footer>
  )
}
