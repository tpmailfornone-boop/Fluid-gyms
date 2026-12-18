import { startTransition, useEffect, useState } from 'react'

/** Becomes true once the browser is idle, the user interacts, or the URL targets a section. */
export function useIdle(preload: () => void, timeout = 1200): boolean {
  const [ready, setReady] = useState(() => window.location.hash.length > 1)

  useEffect(() => {
    if (ready) return
    // A transition lets React render the sections in slices, so taps stay responsive meanwhile.
    // Fetch everything first, in parallel: a transition would otherwise request one chunk at a time.
    const go = () => {
      preload()
      startTransition(() => setReady(true))
    }
    const hasIdle = typeof window.requestIdleCallback === 'function'
    const handle = hasIdle ? window.requestIdleCallback(go, { timeout }) : window.setTimeout(go, 400)
    window.addEventListener('scroll', go, { once: true, passive: true })
    window.addEventListener('touchstart', go, { once: true, passive: true })
    return () => {
      if (hasIdle) window.cancelIdleCallback(handle)
      else window.clearTimeout(handle)
      window.removeEventListener('scroll', go)
      window.removeEventListener('touchstart', go)
    }
  }, [ready, preload, timeout])

  return ready
}
