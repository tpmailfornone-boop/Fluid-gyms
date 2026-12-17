import { useSyncExternalStore } from 'react'

const QUERIES = ['(max-width: 1023px)', '(pointer: coarse)', '(prefers-reduced-motion: reduce)']

type NavigatorWithMemory = Navigator & { deviceMemory?: number }

function isLowEnd(): boolean {
  const nav = navigator as NavigatorWithMemory
  return (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2
}

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((q) => window.matchMedia(q))
  lists.forEach((m) => m.addEventListener('change', onChange))
  return () => lists.forEach((m) => m.removeEventListener('change', onChange))
}

function getSnapshot(): boolean {
  return QUERIES.some((q) => window.matchMedia(q).matches) || isLowEnd()
}

/**
 * "Lite" = phones, tablets, touch screens, reduced-motion users and low-end devices.
 * Lite mode drops WebGL, canvases, blur animations and pointer-tracking effects.
 */
export function useLite(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
