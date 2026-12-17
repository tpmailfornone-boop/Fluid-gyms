import { lazy, Suspense, type ReactNode } from 'react'
import ClickSpark from '@/components/ui/ClickSpark'
import FloatingWhatsApp from '@/components/sections/FloatingWhatsApp'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import Navbar from '@/components/sections/Navbar'
import StickyActions from '@/components/sections/StickyActions'
import { useIdle } from '@/hooks/useIdle'
import { useLenis } from '@/hooks/useLenis'
import { useLite } from '@/hooks/useLite'
import { useScrollRefresh } from '@/hooks/useScrollRefresh'

// Everything below the hero is split into separate chunks and loaded once the page is idle.
const Gallery = lazy(() => import('@/components/sections/Gallery'))
const Stats = lazy(() => import('@/components/sections/Stats'))
const Facilities = lazy(() => import('@/components/sections/Facilities'))
const Programs = lazy(() => import('@/components/sections/Programs'))
const Plans = lazy(() => import('@/components/sections/Plans'))
const Trainers = lazy(() => import('@/components/sections/Trainers'))
const Reviews = lazy(() => import('@/components/sections/Reviews'))
const Trial = lazy(() => import('@/components/sections/Trial'))
const Visit = lazy(() => import('@/components/sections/Visit'))
const Footer = lazy(() => import('@/components/sections/Footer'))
const LeadInbox = lazy(() => import('@/components/sections/LeadInbox'))

function Sparks({ children }: { children: ReactNode }) {
  const lite = useLite()
  // Click-spark canvas is a desktop flourish; skip it on touch devices.
  return lite ? <>{children}</> : <ClickSpark sparkColor={['#2f6bff', '#8bd3ff']}>{children}</ClickSpark>
}

export default function App() {
  useScrollRefresh()
  const ready = useIdle()
  const lite = useLite()
  useLenis(!lite)
  const ownerMode = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('owner') === '1'

  return (
    <Sparks>
      <Navbar />
      <main>
        <Hero />
        {ready && (
          <Suspense fallback={null}>
            <Gallery />
            <Marquee />
            <Stats />
            <Facilities />
            <Programs />
            <Plans />
            <Trainers />
            <Reviews />
            <Trial />
            <Visit />
          </Suspense>
        )}
      </main>
      {ready && (
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      )}
      {ownerMode && (
        <Suspense fallback={null}>
          <LeadInbox />
        </Suspense>
      )}
      <FloatingWhatsApp />
      <StickyActions />
    </Sparks>
  )
}
