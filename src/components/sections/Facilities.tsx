import { Bike, Dumbbell, Flame, Footprints, HeartPulse, Weight } from 'lucide-react'
import FadeContent from '@/components/ui/FadeContent'
import { EQUIPMENT } from '@/data/gym'
import { Card, Heading, Section } from './shared'

const ICONS = [Footprints, HeartPulse, Bike, Flame, Weight, Dumbbell]

export default function Facilities() {
  return (
    <Section id="facilities">
      <Heading
        eyebrow="The floor"
        title={<>Gear that <span className="text-brand">keeps up</span> with you.</>}
        lead="Members consistently point to the equipment: a full cardio line-up and a proper free-weights area."
      />
      <FadeContent effect="fade" stagger={0.08} duration={0.7} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {EQUIPMENT.map((item, i) => {
          const Icon = ICONS[i]
          return (
            <Card key={item.name} spotlightColor="rgba(47,107,255,0.25)" className="h-full rounded-2xl border border-line bg-surface p-4 sm:rounded-3xl sm:p-7">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-brand/10 text-brand sm:mb-10 sm:h-12 sm:w-12">
                <Icon size={24} />
              </div>
              <h3 className="display text-2xl sm:text-3xl">{item.name}</h3>
              <p className="mt-2 text-[13px] leading-snug text-mute sm:text-sm">{item.note}</p>
            </Card>
          )
        })}
      </FadeContent>
    </Section>
  )
}
