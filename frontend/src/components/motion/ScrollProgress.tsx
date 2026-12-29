import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 30, restDelta: 0.001 })

  if (reduceMotion) return null

  return (
    <motion.div
      className="fixed left-0 top-0 z-[120] h-1 w-full origin-left bg-gold-500"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}
