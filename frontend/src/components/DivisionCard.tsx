import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import type { Division } from '../data/divisions'

function AnimatedDivisionIcon({ route, accentClass }: { route: Division['route']; accentClass: string }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.svg
      viewBox="0 0 48 48"
      className={`h-11 w-11 ${accentClass.replace('bg-', 'text-')}`}
      fill="none"
      aria-hidden="true"
      animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {route === '/technologies' && (
        <>
          <rect x="9" y="9" width="30" height="30" rx="7" stroke="currentColor" strokeWidth="2.5" />
          <motion.path d="M17 17h14v14H17zM17 24h14M24 17v14" stroke="currentColor" strokeWidth="2"
            animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }} transition={{ duration: 1.8, repeat: Infinity }} />
        </>
      )}
      {route === '/education' && (
        <>
          <path d="M24 38V14c-6-5-13-6-19-3v20c6-2 13-1 19 7Z" stroke="currentColor" strokeWidth="2.5" />
          <motion.path d="M24 38V14c6-5 13-6 19-3v20c-6-2-13-1-19 7Z" stroke="currentColor" strokeWidth="2.5"
            animate={reduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }} transition={{ duration: 2.2, repeat: Infinity }} />
        </>
      )}
      {route === '/innovation' && (
        <>
          <motion.path d="M24 7c10 6 12 16 8 25-3 7-8 9-8 9s-5-2-8-9c-4-9-2-19 8-25Z" stroke="currentColor" strokeWidth="2.5"
            animate={reduceMotion ? undefined : { rotate: [0, 4, 0] }} transition={{ duration: 2.8, repeat: Infinity }} />
          <circle cx="24" cy="23" r="5" stroke="currentColor" strokeWidth="2.5" />
        </>
      )}
      {route === '/social-impact' && (
        <>
          <motion.path d="M24 40V20M24 29c-8-1-13-6-14-13 8 0 13 5 14 13ZM24 24c8-1 13-6 14-13-8 0-13 5-14 13Z" stroke="currentColor" strokeWidth="2.5"
            animate={reduceMotion ? undefined : { scale: [1, 1.04, 1] }} transition={{ duration: 2.8, repeat: Infinity }} />
          <path d="M15 40h18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </motion.svg>
  )
}

export default function DivisionCard({ division }: { division: Division }) {
  const reduceMotion = useReducedMotion()
  const glowClass = {
    'bg-technologies': 'hover:drop-shadow-[0_16px_18px_theme(colors.technologies/25%)]',
    'bg-education': 'hover:drop-shadow-[0_16px_18px_theme(colors.education/25%)]',
    'bg-innovation': 'hover:drop-shadow-[0_16px_18px_theme(colors.innovation/25%)]',
    'bg-impact': 'hover:drop-shadow-[0_16px_18px_theme(colors.impact/25%)]',
  }[division.accentClass]

  return (
    <motion.article
      className={`group relative overflow-hidden rounded-[24px] border border-navy-950/10 bg-white p-6 shadow-lg transition-[filter] sm:p-7 ${glowClass}`}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <div className={`absolute right-5 top-4 text-5xl font-bold opacity-[0.07] ${division.textAccentClass}`} aria-hidden="true">
        {division.number}
      </div>
      <AnimatedDivisionIcon route={division.route} accentClass={division.accentClass} />
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-muted">
        Division {division.number}
      </p>
      <h3 className="max-w-xs text-xl font-bold leading-snug text-navy-950">
        {division.name}
      </h3>
      <p className="mt-4 min-h-20 text-base leading-6 text-body">
        {division.focus}
      </p>
      <Link
        to={division.route}
        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-navy-950 px-5 text-sm font-bold text-white transition-colors hover:bg-navy-950/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-950"
        aria-label={`Explore ${division.name}`}
      >
        Explore division
        <motion.span aria-hidden="true" animate={reduceMotion ? undefined : { x: [0, 3, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          →
        </motion.span>
      </Link>
    </motion.article>
  )
}
