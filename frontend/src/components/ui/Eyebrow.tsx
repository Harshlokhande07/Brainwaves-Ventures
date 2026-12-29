import type { ReactNode } from 'react'

type EyebrowProps = {
  children: ReactNode
  icon?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}

export default function Eyebrow({
  children,
  icon,
  tone = 'light',
  className = '',
}: EyebrowProps) {
  const toneClasses =
    tone === 'dark'
      ? 'border-white/15 bg-white/10 text-gold-400'
      : 'border-navy-950/10 bg-white text-navy-950 shadow-sm'

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-eyebrow ${toneClasses} ${className}`}
    >
      {icon && <span aria-hidden="true" className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  )
}
