import ScrollVelocity from '@/components/ui/ScrollVelocity'

export default function Marquee() {
  return (
    <div className="relative border-y border-line bg-surface py-6" aria-hidden>
      <ScrollVelocity
        texts={['Strength · Cardio · Conditioning · Mobility ·', 'Lift heavy · Run far · Recover well ·']}
        velocity={55}
        className="display text-5xl text-bone/90 md:text-7xl"
        fadeEdges
        gap={40}
      />
    </div>
  )
}
