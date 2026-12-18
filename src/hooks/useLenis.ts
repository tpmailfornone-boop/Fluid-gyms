import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * Smooth, inertia-based wheel scrolling (desktop only).
 * Driven by GSAP's ticker so ScrollTrigger reveals stay in sync with the smoothed position.
 * Touch devices keep native momentum scrolling, which is already smoother than any JS emulation,
 * and never download the Lenis code.
 */
export function useLenis(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return

      const lenis = new Lenis({
        lerp: 0.09,
        wheelMultiplier: 1,
        smoothWheel: true,
        autoRaf: false,
        // Offset lands each section's small label just below the fixed navbar (section padding is included).
        anchors: { offset: 100 },
      })

      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      cleanup = () => {
        gsap.ticker.remove(tick)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.destroy()
      }
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [enabled])
}
