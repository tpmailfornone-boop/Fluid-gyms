import { useState } from 'react'
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import FadeContent from '@/components/ui/FadeContent'
import { GYM, HOURS, WHATSAPP_TRIAL } from '@/data/gym'
import { useLite } from '@/hooks/useLite'
import { useOpenNow } from '@/hooks/useOpenNow'
import { Heading, Section } from './shared'

export default function Visit() {
  const { open, label } = useOpenNow()
  const lite = useLite()
  const [mapOn, setMapOn] = useState(false)
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'Asia/Kolkata' })

  return (
    <Section id="visit">
      <Heading
        eyebrow="Visit"
        title={
          <>
            Come <span className="text-brand">train</span>.
          </>
        }
        lead="Walk in, say hi, and look around before you commit. We are on Jal Vayu Vihar Road, Block L."
      />
      <FadeContent effect="fade" className="grid gap-5 lg:grid-cols-[3fr_2fr]">
        <div className="min-h-[300px] overflow-hidden rounded-3xl border border-line lg:min-h-[380px]">
          {lite && !mapOn ? (
            <button
              type="button"
              onClick={() => setMapOn(true)}
              className="group relative flex h-full min-h-[300px] w-full flex-col items-center justify-center gap-3 overflow-hidden bg-surface p-6 text-center"
            >
              <img
                src="/photos/reception.webp"
                alt=""
                aria-hidden
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/70" aria-hidden />
              <MapPin size={32} className="relative text-brand" />
              <span className="display relative text-3xl">Load the map</span>
              <span className="relative text-xs text-mute">Saves data until you need it</span>
            </button>
          ) : (
            <iframe
              title="FLUID Gym on Google Maps"
              src={GYM.mapsEmbed}
              className="map-frame h-full min-h-[380px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>
        <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-7">
          <div className="flex gap-3">
            <MapPin className="mt-1 shrink-0 text-brand" size={20} />
            <div>
              <address className="text-sm not-italic leading-relaxed text-bone/85">{GYM.address}</address>
              <a
                href={GYM.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-ice hover:text-white"
              >
                Get directions <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
          <p className={`text-sm font-bold ${open ? 'text-brand' : 'text-flame'}`}>{label}</p>
          <table className="w-full text-sm">
            <tbody>
              {HOURS.map((h) => (
                <tr key={h.day} className={`border-t border-line ${h.day === today ? 'font-bold text-ice' : 'text-mute'}`}>
                  <td className="py-2">{h.day}</td>
                  <td className="py-2 text-right">{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <a
              href={`tel:${GYM.phoneTel}`}
              className="flex items-center justify-center gap-2 rounded-full border border-line px-4 py-3 text-sm font-bold hover:border-brand hover:text-ice"
            >
              <Phone size={15} /> Call
            </a>
            <a
              href={WHATSAPP_TRIAL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-extrabold text-white"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>
        </div>
      </FadeContent>
    </Section>
  )
}
