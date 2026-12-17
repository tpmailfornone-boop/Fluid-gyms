import { Bike, Dumbbell, Flame, Footprints, HeartPulse, Weight } from 'lucide-react'
import FadeContent from '@/components/ui/FadeContent'
import SpotlightCard from '@/components/ui/SpotlightCard'
import { EQUIPMENT } from '@/data/gym'
import { Heading, Section } from './shared'

const ICONS = [Footprints, HeartPulse, Bike, Flame, Weight, Dumbbell]

export default function Facilities() {
  return (
    <Section id="facilities">
      <Heading
        eyebrow="The floor"
        title={<>Gear that <span className="text-lime">keeps up</span> with you.</>}
        lead="Members consistently point to the equipment: a full cardio line-up and a proper free-weights area."
      />
      <FadeContent effect="fade" stagger={0.08} duration={0.7} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EQUIPMENT.map((item, i) => {
          const Icon = ICONS[i]
          return (
            <SpotlightCard key={item.name} spotlightColor="rgba(198,255,0,0.22)" className="h-full rounded-3xl border border-line bg-surface p-7">
              <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/10 text-lime">
                <Icon size={24} />
              </div>
              <h3 className="display text-3xl">{item.name}</h3>
              <p className="mt-2 text-sm text-mute">{item.note}</p>
            </SpotlightCard>
          )
        })}
      </FadeContent>
    </Section>
  )
}
