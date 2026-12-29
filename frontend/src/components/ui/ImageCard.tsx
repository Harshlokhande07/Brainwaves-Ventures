import type { ReactNode } from 'react'

type ImageCardProps = {
  title: string
  description: string
  icon: ReactNode
  imageSrc?: string
  imageAlt?: string
  className?: string
}

export default function ImageCard({
  title,
  description,
  icon,
  imageSrc,
  imageAlt = '',
  className = '',
}: ImageCardProps) {
  return (
    <article
      className={`group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-card border border-navy-950/10 bg-navy-950 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-hover ${className}`}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-950/95 to-navy-950/80"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-950/15"
      />
      <div className="relative z-10 p-6 text-white">
        <span className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-white text-navy-950 shadow-sm">
          {icon}
        </span>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/85">{description}</p>
      </div>
    </article>
  )
}
