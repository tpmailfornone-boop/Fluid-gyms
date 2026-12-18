import { CalendarCheck, MessageCircle, Phone } from 'lucide-react'
import { GYM, WHATSAPP_TRIAL } from '@/data/gym'

export default function StickyActions() {
  return (
    <div className="cta-bar fixed inset-x-0 bottom-0 z-50 border-t border-line bg-ink/95 backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-3 gap-2 whitespace-nowrap px-3 py-2.5 max-[359px]:[&_svg]:hidden">
        <a
          href={`tel:${GYM.phoneTel}`}
          className="flex items-center justify-center gap-2 rounded-xl border border-line px-2 py-3 text-sm font-bold text-bone active:bg-white/5"
        >
          <Phone size={16} /> Call
        </a>
        <a
          href={WHATSAPP_TRIAL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl border border-line px-2 py-3 text-sm font-bold text-bone active:bg-white/5"
        >
          <MessageCircle size={16} /> WhatsApp
        </a>
        <a
          href="#trial"
          className="flex items-center justify-center gap-2 rounded-xl bg-brand px-2 py-3 text-sm font-extrabold text-white active:bg-brand/90"
        >
          <CalendarCheck size={16} /> Free trial
        </a>
      </div>
    </div>
  )
}
