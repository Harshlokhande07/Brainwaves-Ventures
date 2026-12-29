import { motion, useReducedMotion } from 'framer-motion'

const nodes = [
  [12, 30], [28, 18], [46, 34], [64, 20], [82, 38],
  [18, 64], [38, 72], [58, 58], [76, 70], [88, 54],
]

export default function NetworkBackground() {
  const reduceMotion = useReducedMotion()

  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-50" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <motion.g
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={reduceMotion ? undefined : { opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        {nodes.map(([x1, y1], index) =>
          nodes.slice(index + 1).map(([x2, y2], nextIndex) => {
            const distance = Math.hypot(x2 - x1, y2 - y1)
            return distance < 28 ? (
              <motion.line
                key={`${index}-${nextIndex}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--color-navy)"
                strokeOpacity="0.16"
                strokeWidth="0.25"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={reduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: index * 0.04 }}
              />
            ) : null
          }),
        )}
        {nodes.map(([x, y], index) => (
          <motion.circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="0.7"
            fill="var(--color-gold)"
            initial={reduceMotion ? false : { opacity: 0, scale: 0 }}
            animate={reduceMotion ? undefined : { opacity: 0.9, scale: [1, 1.5, 1] }}
            transition={{ duration: reduceMotion ? 0 : 2.4, delay: index * 0.08, repeat: reduceMotion ? 0 : Infinity }}
          />
        ))}
      </motion.g>
    </svg>
  )
}
