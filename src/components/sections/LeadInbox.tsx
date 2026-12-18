import { useEffect, useState } from 'react'
import { Download, Inbox, Trash2, X } from 'lucide-react'
import { clearLeads, LEADS_EVENT, leadsToCsv, loadLeads, type Lead } from '@/lib/leads'

function fmt(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: 'numeric', minute: '2-digit' })
  } catch {
    return iso
  }
}

export default function LeadInbox() {
  const [open, setOpen] = useState(true)
  const [leads, setLeads] = useState<Lead[]>(() => loadLeads())

  useEffect(() => {
    const reload = () => setLeads(loadLeads())
    window.addEventListener(LEADS_EVENT, reload)
    window.addEventListener('storage', reload) // submitted from another tab
    return () => {
      window.removeEventListener(LEADS_EVENT, reload)
      window.removeEventListener('storage', reload)
    }
  }, [])

  function download() {
    const blob = new Blob([leadsToCsv(leads)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `fluid-gym-leads-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  function reset() {
    if (!window.confirm('Delete all leads saved on this device?')) return
    clearLeads()
    setLeads([])
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-24 left-4 z-[60] flex items-center gap-2 rounded-full border border-brand/40 bg-ink/95 px-4 py-2.5 text-xs font-bold text-ice shadow-xl backdrop-blur lg:bottom-6"
      >
        <Inbox size={14} /> Leads ({leads.length})
      </button>
    )
  }

  return (
    <aside className="fixed bottom-24 right-3 z-[60] flex max-h-[70vh] w-[min(94vw,400px)] flex-col overflow-hidden rounded-2xl border border-brand/35 bg-ink/97 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl lg:bottom-6">
      <header className="flex items-start justify-between gap-3 border-b border-line px-4 py-3">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-ice">Owner preview</p>
          <h2 className="mt-0.5 text-sm font-bold text-bone">
            Leads captured on this device <span className="text-mute">· {leads.length}</span>
          </h2>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Hide lead inbox" className="text-mute hover:text-bone">
          <X size={17} />
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {leads.length === 0 ? (
          <p className="px-4 py-8 text-center text-xs leading-relaxed text-mute">
            No leads yet. Submit the free-trial form on the page and it will show up here — no server needed for the demo.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {leads.map((lead) => (
              <li key={lead.id} className="px-4 py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-bold text-bone">{lead.name}</p>
                  <a href={`tel:${lead.phone.replace(/\s/g, '')}`} className="text-xs font-semibold text-ice">
                    {lead.phone}
                  </a>
                </div>
                <p className="mt-1 text-[11px] text-mute">
                  {lead.goal} · {lead.time}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-mute/70">{fmt(lead.at)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <footer className="flex items-center gap-2 border-t border-line px-3 py-2.5">
        <button
          type="button"
          onClick={download}
          disabled={!leads.length}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line px-3 py-2 text-[11px] font-bold text-bone disabled:opacity-40"
        >
          <Download size={13} /> CSV
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={!leads.length}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-line px-3 py-2 text-[11px] font-bold text-mute disabled:opacity-40 hover:text-flame"
        >
          <Trash2 size={13} /> Clear
        </button>
      </footer>
      <p className="border-t border-line px-4 py-2 text-[11px] leading-relaxed text-mute/70">
        Demo inbox stored in this browser. In production, point the form at a Google Sheet, email or CRM.
      </p>
    </aside>
  )
}
