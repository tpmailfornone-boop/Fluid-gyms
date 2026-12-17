import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Scroll-reveal animations measure element positions once. Fonts, canvases and the
 * bento grid change the page height after that, so re-measure whenever it changes.
 */
export function useScrollRefresh() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const refresh = () => {
      clearTimeout(timer)
      timer = setTimeout(() => ScrollTrigger.refresh(), 150)
    }
    const observer = new ResizeObserver(refresh)
    observer.observe(document.body)
    void document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      window.removeEventListener('load', refresh)
    }
  }, [])
}
