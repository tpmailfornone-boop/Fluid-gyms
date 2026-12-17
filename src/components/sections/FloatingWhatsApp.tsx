import { MessageCircle } from 'lucide-react'
import { GYM } from '@/data/gym'

export default function FloatingWhatsApp() {
  return (
    <a
      href={GYM.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with FLUID Gym on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink shadow-[0_8px_40px_rgba(198,255,0,0.35)] transition-transform hover:scale-110"
    >
      <MessageCircle size={26} strokeWidth={2.5} />
    </a>
  )
}
