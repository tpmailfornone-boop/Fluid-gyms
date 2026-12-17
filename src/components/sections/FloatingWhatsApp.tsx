import { MessageCircle } from 'lucide-react'
import { WHATSAPP_TRIAL } from '@/data/gym'

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_TRIAL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with FLUID Gym on WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#052e16] shadow-[0_8px_40px_rgba(37,211,102,0.35)] transition-transform hover:scale-110 lg:flex"
    >
      <MessageCircle size={26} strokeWidth={2.5} />
    </a>
  )
}
