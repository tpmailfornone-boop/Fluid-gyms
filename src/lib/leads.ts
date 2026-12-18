export type Lead = {
  id: string
  name: string
  phone: string
  goal: string
  time: string
  at: string
}

const KEY = 'fluid-gym-leads-v1'

/** Fired on window after a lead is saved, so an open inbox can refresh. */
export const LEADS_EVENT = 'fluid:leads'

export function loadLeads(): Lead[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Lead[]) : []
  } catch {
    return []
  }
}

export function saveLead(lead: Omit<Lead, 'id' | 'at'>): Lead {
  const entry: Lead = {
    ...lead,
    id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now()),
    at: new Date().toISOString(),
  }
  const next = [entry, ...loadLeads()].slice(0, 200)
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage can be full or disabled; the WhatsApp handoff still works.
  }
  window.dispatchEvent(new Event(LEADS_EVENT))
  return entry
}

export function clearLeads(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}

/** Quote a CSV cell, and stop spreadsheets from running typed text as a formula. */
function csvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value
  return `"${safe.replace(/"/g, '""')}"`
}

export function leadsToCsv(leads: Lead[]): string {
  const head = ['name', 'phone', 'goal', 'preferred_time', 'captured_at']
  // Without the "+", Excel keeps the number as text instead of reading a formula.
  const rows = leads.map((l) => [l.name, l.phone.replace(/^\+/, ''), l.goal, l.time, l.at])
  // The leading byte-order mark makes Excel read UTF-8 (Hindi names, "·", "–") correctly.
  return '\uFEFF' + [head, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n')
}

export function normalisePhone(input: string): string | null {
  const digits = input.replace(/\D/g, '')
  const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits.length === 11 && digits.startsWith('0') ? digits.slice(1) : digits
  if (!/^[6-9]\d{9}$/.test(local)) return null
  return local
}
