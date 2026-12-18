import { lazy, Suspense, useEffect, type ReactNode } from 'react'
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
const sections = {
  Gallery: () => import('@/components/sections/Gallery'),
  Stats: () => import('@/components/sections/Stats'),
  Facilities: () => import('@/components/sections/Facilities'),
  Programs: () => import('@/components/sections/Programs'),
  Plans: () => import('@/components/sections/Plans'),
  Trainers: () => import('@/components/sections/Trainers'),
  Reviews: () => import('@/components/sections/Reviews'),
  Trial: () => import('@/components/sections/Trial'),
  Visit: () => import('@/components/sections/Visit'),
  Footer: () => import('@/components/sections/Footer'),
}
const preloadSections = () => Object.values(sections).forEach((load) => void load())

const Gallery = lazy(sections.Gallery)
const Stats = lazy(sections.Stats)
const Facilities = lazy(sections.Facilities)
const Programs = lazy(sections.Programs)
const Plans = lazy(sections.Plans)
const Trainers = lazy(sections.Trainers)
const Reviews = lazy(sections.Reviews)
const Trial = lazy(sections.Trial)
const Visit = lazy(sections.Visit)
const Footer = lazy(sections.Footer)
const LeadInbox = lazy(() => import('@/components/sections/LeadInbox'))

/**
 * Sections below the hero load late, so a shared #link (or an early tap) has no
 * target yet. This mounts with them and jumps there once they exist.
 */
function ScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return null
}

function Sparks({ children }: { children: ReactNode }) {
  const lite = useLite()
  // Click-spark canvas is a desktop flourish; skip it on touch devices.
  return lite ? <>{children}</> : <ClickSpark sparkColor={['#2f6bff', '#8bd3ff']}>{children}</ClickSpark>
}

export default function App() {
  useScrollRefresh()
  const ready = useIdle(preloadSections)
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
            <ScrollToHash />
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
