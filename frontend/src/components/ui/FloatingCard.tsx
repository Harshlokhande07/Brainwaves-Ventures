import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion, type MotionValue } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type FloatingCardProps = {
  to: string
  title: string
  subtitle: string
  icon: ReactNode
  accentClass?: string
  delay?: number
  floatDuration?: number
  parallaxX?: MotionValue<number>
  parallaxY?: MotionValue<number>
  className?: string
}

export default function FloatingCard({
  to,
  title,
  subtitle,
  icon,
  accentClass = 'bg-navy-950 text-gold-400',
  delay = 0,
  floatDuration = 5,
  parallaxX,
  parallaxY,
  className = '',
}: FloatingCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      style={reduceMotion ? undefined : { x: parallaxX, y: parallaxY }}
      className={className}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22, delay }}
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: floatDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: delay + 0.4,
                }
          }
        >
          <Link
            to={to}
            className="group flex w-full items-start gap-3 rounded-2xl border border-navy-950/10 bg-white/95 p-3.5 shadow-soft backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-soft-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-950"
          >
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform duration-200 group-hover:rotate-[8deg] ${accentClass}`}
              aria-hidden="true"
            >
              {icon}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <p className="text-sm font-semibold leading-tight text-navy-950">
                  {title}
                </p>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 -translate-x-1 text-navy-950 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </div>
              <p className="mt-1 text-xs leading-snug text-body">
                {subtitle}
              </p>
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
