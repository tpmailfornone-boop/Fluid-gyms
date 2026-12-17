import ClickSpark from '@/components/ui/ClickSpark'
import Facilities from '@/components/sections/Facilities'
import Footer from '@/components/sections/Footer'
import FloatingWhatsApp from '@/components/sections/FloatingWhatsApp'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import Navbar from '@/components/sections/Navbar'
import Plans from '@/components/sections/Plans'
import Programs from '@/components/sections/Programs'
import Reviews from '@/components/sections/Reviews'
import Stats from '@/components/sections/Stats'
import Trainers from '@/components/sections/Trainers'
import Visit from '@/components/sections/Visit'
import { useScrollRefresh } from '@/hooks/useScrollRefresh'

export default function App() {
  useScrollRefresh()
  return (
    <ClickSpark sparkColor={['#c6ff00', '#ff5a1f']}>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Facilities />
        <Programs />
        <Plans />
        <Trainers />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </ClickSpark>
  )
}
