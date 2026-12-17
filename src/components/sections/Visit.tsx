import { MapPin, MessageCircle, Phone } from 'lucide-react'
import FadeContent from '@/components/ui/FadeContent'
import { GYM, HOURS } from '@/data/gym'
import { useOpenNow } from '@/hooks/useOpenNow'
import { Heading, Section } from './shared'

export default function Visit() {
  const { open, label } = useOpenNow()
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'Asia/Kolkata' })

  return (
    <Section id="visit">
      <Heading eyebrow="Visit" title={<>Come <span className="text-lime">train</span>.</>} lead="Walk in, say hi, and look around before you commit." />
      <FadeContent effect="fade" className="grid gap-5 lg:grid-cols-[3fr_2fr]">
        <div className="min-h-[360px] overflow-hidden rounded-3xl border border-line">
          <iframe
            title="FLUID Gym on Google Maps"
            src={GYM.mapsEmbed}
            className="map-frame h-full min-h-[360px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-7">
          <div className="flex gap-3">
            <MapPin className="mt-1 shrink-0 text-lime" size={20} />
            <address className="text-sm not-italic leading-relaxed text-bone/85">{GYM.address}</address>
          </div>
          <p className={`text-sm font-bold ${open ? 'text-lime' : 'text-ember'}`}>{label}</p>
          <table className="w-full text-sm">
            <tbody>
              {HOURS.map((h) => (
                <tr key={h.day} className={`border-t border-line ${h.day === today ? 'font-bold text-lime' : 'text-mute'}`}>
                  <td className="py-2">{h.day}</td>
                  <td className="py-2 text-right">{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <a href={`tel:${GYM.phoneTel}`} className="flex items-center justify-center gap-2 rounded-full border border-line px-4 py-3 text-sm font-bold hover:border-lime hover:text-lime">
              <Phone size={15} /> Call
            </a>
            <a href={GYM.whatsapp} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-lime px-4 py-3 text-sm font-extrabold text-ink">
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>
        </div>
      </FadeContent>
    </Section>
  )
}
