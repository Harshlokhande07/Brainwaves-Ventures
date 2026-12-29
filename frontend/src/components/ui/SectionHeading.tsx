import type { ReactNode } from 'react'
import Eyebrow from './Eyebrow'

type SectionHeadingProps = {
  eyebrow?: string
  eyebrowIcon?: ReactNode
  title: string
  highlight?: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  highlight,
  description,
  align = 'left',
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'
  const titleColor = tone === 'dark' ? 'text-white' : 'text-navy-950'
  const descColor = tone === 'dark' ? 'text-white/80' : 'text-muted'

  return (
    <div className={`flex max-w-2xl flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <Eyebrow icon={eyebrowIcon} tone={tone} className="mb-4">
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className={titleColor}>
        {title}
        {highlight && (
          <>
            {' '}
            <span className="relative inline-block pb-1.5">
              <span>{highlight}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 -z-0 h-1 rounded-full bg-gold-500/80"
              />
            </span>
          </>
        )}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-[1.7] ${descColor}`}>{description}</p>
      )}
    </div>
  )
}
