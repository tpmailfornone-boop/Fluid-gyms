import { useId } from 'react'

/**
 * Wordmark rebuilt from the gym's own signage: blue roundel with a white
 * wave, FLUID in blue and the ACTIVE FITNESS bar in red.
 * Replace with the owner's vector logo when they share it.
 */
export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5b9dff" />
          <stop offset="55%" stopColor="#2f6bff" />
          <stop offset="100%" stopColor="#1746c9" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill={`url(#${id}-bg)`} />
      <path
        d="M7 36c9-2 13-8 21-8 6 0 8 4 14 4 6 0 9-4 15-7v7c-6 4-10 7-16 7-6 0-8-4-14-4-7 0-11 5-20 7z"
        fill="#ffffff"
        opacity="0.95"
      />
      <path
        d="M7 47c9-2 13-7 20-7 5 0 7 3 12 3 6 0 10-3 18-7v6c-7 4-12 7-18 7-5 0-7-3-12-3-7 0-11 4-20 6z"
        fill="#dceaff"
        opacity="0.9"
      />
    </svg>
  )
}

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="flex flex-col justify-center leading-none">
        <span className="display text-[1.7rem] tracking-tight text-brand">FLUID</span>
        <span className="mt-1 w-fit bg-flame px-1.5 py-[2px] text-[0.5rem] font-extrabold uppercase leading-none tracking-[0.22em] text-white">
          Active Fitness
        </span>
      </span>
    </span>
  )
}
