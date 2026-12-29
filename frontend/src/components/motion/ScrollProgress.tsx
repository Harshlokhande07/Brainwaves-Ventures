import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 30, restDelta: 0.001 })

  if (reduceMotion) return null

  return (
    <motion.div
      className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#FACC15]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}
