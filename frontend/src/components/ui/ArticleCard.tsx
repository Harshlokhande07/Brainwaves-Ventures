import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type ArticleCardProps = {
  to: string
  tag: string
  title: string
  summary: string
  icon?: ReactNode
  imageSrc?: string
  imageAlt?: string
  accentClass?: string
  className?: string
}

export default function ArticleCard({
  to,
  tag,
  title,
  summary,
  icon,
  imageSrc,
  imageAlt = '',
  accentClass = 'bg-navy-950',
  className = '',
}: ArticleCardProps) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-card border border-navy-950/[0.08] bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-hover ${className}`}
    >
      <div className="relative h-48 overflow-hidden bg-surface">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            width={1344}
            height={756}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className={`h-full w-full opacity-15 ${accentClass}`}
          />
        )}
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-950 shadow-sm backdrop-blur-sm">
          <span className={`h-2 w-2 rounded-full ${accentClass}`} aria-hidden="true" />
          {tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-navy-950">{title}</h3>
          {icon && (
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white ${accentClass}`}
              aria-hidden="true"
            >
              {icon}
            </span>
          )}
        </div>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
          {summary}
        </p>
        <Link
          to={to}
          className="mt-4 inline-flex min-h-[44px] w-fit items-center gap-1.5 text-sm font-semibold text-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-950"
        >
          <span>Learn More</span>
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  )
}
