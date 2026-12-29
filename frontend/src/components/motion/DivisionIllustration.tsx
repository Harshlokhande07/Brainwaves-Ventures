import { motion, useReducedMotion } from 'framer-motion'
import type { Division } from '../../data/divisions'

export default function DivisionIllustration({ division }: { division: Division }) {
  const reduceMotion = useReducedMotion()

  if (division.route === '/technologies') {
    return (
      <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label="Technology circuit illustration">
        <motion.g
          animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="95" y="70" width="230" height="150" rx="24" fill="var(--color-white)" stroke="var(--color-technologies)" strokeWidth="4" />
          {[120, 155, 190, 225, 260].map((x) => (
            <motion.rect key={x} x={x - 14} y="115" width="28" height="28" rx="7" fill="var(--color-light)" stroke="var(--color-technologies)" strokeWidth="3"
              animate={reduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }} transition={{ duration: 2, repeat: Infinity, delay: x / 500 }} />
          ))}
          {[120, 155, 190, 225, 260].map((x) => <path key={x} d={`M${x} 143v28`} stroke="var(--color-technologies)" strokeWidth="3" />)}
        </motion.g>
      </svg>
    )
  }

  if (division.route === '/education') {
    return (
      <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label="Open book illustration">
        <motion.g
          animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M210 230V115c-46-42-100-42-145-20v130c45-20 99-18 145 5Z" fill="var(--color-light)" stroke="var(--color-education)" strokeWidth="4" />
          <path d="M210 230V115c46-42 100-42 145-20v130c-45-20-99-18-145 5Z" fill="var(--color-white)" stroke="var(--color-education)" strokeWidth="4" />
          <motion.path d="M210 115v115" stroke="var(--color-education)" strokeWidth="4" initial={reduceMotion ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2 }} />
        </motion.g>
      </svg>
    )
  }

  if (division.route === '/innovation') {
    return (
      <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label="Rocket illustration">
        <motion.g
          initial={reduceMotion ? false : { opacity: 0, x: -20, y: 20 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0, y: [0, -7, 0] }}
          transition={{ duration: reduceMotion ? 0 : 3, repeat: reduceMotion ? 0 : Infinity, repeatType: 'loop' }}
        >
          <path d="M208 50c55 28 75 79 61 136-12 48-58 70-58 70s-46-22-58-70c-14-57 6-108 55-136Z" fill="var(--color-white)" stroke="var(--color-innovation)" strokeWidth="5" />
          <circle cx="208" cy="132" r="24" fill="var(--color-white)" stroke="var(--color-innovation)" strokeWidth="5" />
          <motion.path d="M179 215l29 55 29-55" fill="var(--color-light)" stroke="var(--color-innovation)" strokeWidth="4"
            animate={reduceMotion ? undefined : { opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity }} />
        </motion.g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label="Growing plant illustration">
      <motion.g
        initial={reduceMotion ? false : { scale: 0.92, opacity: 0 }}
        animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <path d="M210 245V115" stroke="var(--color-social-impact)" strokeWidth="8" strokeLinecap="round" />
        <motion.path d="M208 172c-40-4-68-30-72-70 42-2 70 20 72 70Z" fill="var(--color-light)" stroke="var(--color-social-impact)" strokeWidth="4"
          animate={reduceMotion ? undefined : { rotate: [0, -3, 0] }} transition={{ duration: 2.8, repeat: Infinity }} />
        <motion.path d="M212 145c42-2 70-28 74-68-42-2-72 22-74 68Z" fill="var(--color-light)" stroke="var(--color-social-impact)" strokeWidth="4"
          animate={reduceMotion ? undefined : { rotate: [0, 3, 0] }} transition={{ duration: 3, repeat: Infinity }} />
        <rect x="155" y="238" width="110" height="18" rx="9" fill="var(--color-social-impact)" />
      </motion.g>
    </svg>
  )
}
