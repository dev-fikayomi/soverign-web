// Brand logo mark + decorative floating shapes reused across pages.

export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  // Stacked offset parallelogram mark in brand blue + orange.
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="skewY(-12)">
        <rect x="10" y="16" width="20" height="6" rx="2" fill="#2C45D6" />
        <rect x="10" y="24" width="20" height="6" rx="2" fill="#F2641E" />
        <rect x="18" y="32" width="20" height="6" rx="2" fill="#2C45D6" />
      </g>
    </svg>
  )
}

export function LogoFull({ light = true }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark className="h-8 w-8" />
      <span className={`font-display text-xl font-bold ${light ? 'text-white' : 'text-ink'}`}>
        Sovereign Tech
      </span>
    </span>
  )
}

// Wavy ribbon decoration (top-left on most pages)
export function RibbonShape({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 90" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 40 C30 5, 55 5, 80 40 S130 75, 155 40" stroke="#b9c0ff" strokeWidth="10" strokeLinecap="round" opacity="0.8" />
      <path d="M5 60 C30 25, 55 25, 80 60 S130 95, 155 60" stroke="#7c5cff" strokeWidth="8" strokeLinecap="round" opacity="0.55" />
    </svg>
  )
}

// Green wavy ribbon (top-right)
export function GreenRibbon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 70" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 35 C35 5, 60 60, 90 30 S140 5, 155 35" stroke="#36c46b" strokeWidth="11" strokeLinecap="round" />
    </svg>
  )
}

// Hollow triangle accent
export function TriangleShape({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 70" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 8 L72 60 L8 60 Z" stroke="#7c5cff" strokeWidth="3" />
      <path d="M40 8 L72 60 L8 60 Z" fill="#5a2a8a" opacity="0.35" />
    </svg>
  )
}

// Little yellow plus / sparkle
export function PlusShape({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 4 C22 14 26 18 36 20 C26 22 22 26 20 36 C18 26 14 22 4 20 C14 18 18 14 20 4Z" fill="#FFC83D" />
    </svg>
  )
}
