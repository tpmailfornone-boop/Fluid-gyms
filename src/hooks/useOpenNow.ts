import { useEffect, useState } from 'react'
import { GYM } from '@/data/gym'

export type OpenState = { open: boolean; label: string }

/** Computes open/closed in India time (IST), regardless of the visitor's timezone. */
export function getOpenState(now = new Date()): OpenState {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(now)
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon'
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24
  const dayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(weekday)

  if (dayIndex === GYM.closedDay) return { open: false, label: 'Closed today · Opens Mon 6 AM' }
  if (hour >= GYM.openHour && hour < GYM.closeHour) return { open: true, label: 'Open now · Closes 11 PM' }
  if (hour < GYM.openHour) return { open: false, label: 'Closed · Opens 6 AM' }
  return { open: false, label: dayIndex === 6 ? 'Closed · Opens Mon 6 AM' : 'Closed · Opens 6 AM' }
}

export function useOpenNow(): OpenState {
  const [state, setState] = useState<OpenState>(() => getOpenState())
  useEffect(() => {
    const id = setInterval(() => setState(getOpenState()), 60_000)
    return () => clearInterval(id)
  }, [])
  return state
}
