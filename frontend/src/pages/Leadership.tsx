import { User } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/motion/Reveal'
import { directors, founder, operationsHead } from '../data/leadership'

export default function Leadership() {
  const reduceMotion = useReducedMotion()

  return (
    <main id="main-content">
      {/* Compact Hero */}
      <section className="bg-surface pb-10 pt-4 lg:pb-12 lg:pt-6">
        <div className="container-shell">
          <div className="rounded-panel border border-navy-950/[0.08] bg-gradient-to-br from-[#123A66] to-[#0B1F3A] px-6 py-10 text-white shadow-soft sm:px-10 lg:px-14 lg:py-14">
            <Eyebrow tone="dark">Leadership</Eyebrow>
            <h1 className="mt-5 max-w-3xl text-white">
              Corporate{' '}
              <span className="relative inline-block">
                <span>management</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-0 h-1.5 rounded-full bg-gold-500/80"
                />
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-white/80">
              An organizational structure connecting overall leadership, four domain directors and central operations.
            </p>
          </div>
        </div>
      </section>

      {/* Org Chart */}
      <section className="section-shell bg-white" aria-label="Management structure">
        <div className="container-shell">
          {/* Tier 1: Founder / Managing Director */}
          <Reveal>
            <article className="mx-auto max-w-sm rounded-card border border-navy-950/[0.08] border-t-4 border-t-gold-500 bg-gradient-to-br from-[#123A66] to-[#0B1F3A] px-6 py-8 text-center text-white shadow-soft">
              <span
                className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold-400/30 bg-white/10 text-gold-400"
                aria-hidden="true"
              >
                <User size={24} />
              </span>
              <h2 className="mt-4 text-lg font-bold text-white">
                {founder.title}
              </h2>
              {founder.name && (
                <p className="mt-1.5 text-base font-semibold text-gold-400">{founder.name}</p>
              )}
              <p className="mt-2 text-sm text-white/80">{founder.responsibility}</p>
            </article>
          </Reveal>

          {/* Connector: Tier 1 -> Tier 2 */}
          <motion.div
            className="mx-auto my-5 h-10 w-px origin-top bg-navy-950/20"
            initial={reduceMotion ? false : { scaleY: 0, opacity: 0 }}
            whileInView={reduceMotion ? undefined : { scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.5 }}
            aria-hidden="true"
          />
          <motion.svg
            className="mx-auto hidden h-8 w-full lg:block"
            viewBox="0 0 1000 32"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M500 0V16M125 16H875M125 16V32M375 16V32M625 16V32M875 16V32"
              fill="none"
              stroke="var(--color-muted)"
              strokeOpacity="0.45"
              strokeWidth="2"
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={reduceMotion ? undefined : { pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </motion.svg>

          {/* Tier 2: 4 Domain Directors */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {directors.map((director, index) => (
              <Reveal key={director.title} delay={index * 0.08}>
                <article
                  className={`flex h-full flex-col items-center rounded-card border border-navy-950/[0.08] border-t-4 ${director.accentClass} bg-white px-5 py-7 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-hover`}
                >
                  <span
                    className="grid h-12 w-12 place-items-center rounded-full bg-surface text-navy-950"
                    aria-hidden="true"
                  >
                    <User size={20} />
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-eyebrow text-muted">
                    Domain {index + 1}
                  </p>
                  <h2 className="mt-1.5 text-lg font-bold text-navy-950">
                    {director.title}
                  </h2>
                  {director.name && (
                    <p className="mt-1 text-sm font-semibold text-navy-950">{director.name}</p>
                  )}
                  <p className="mt-1.5 text-sm text-muted">{director.responsibility}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Connector: Tier 2 -> Tier 3 */}
          <motion.div
            className="mx-auto my-5 h-10 w-px origin-top bg-navy-950/20"
            initial={reduceMotion ? false : { scaleY: 0, opacity: 0 }}
            whileInView={reduceMotion ? undefined : { scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            aria-hidden="true"
          />

          {/* Tier 3: Finance & Operations Head */}
          <Reveal delay={0.3}>
            <article
              className={`mx-auto max-w-md rounded-card border border-navy-950/[0.08] border-t-4 ${operationsHead.accentClass} bg-surface px-6 py-7 text-center shadow-soft`}
            >
              <span
                className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white text-navy-950 shadow-sm"
                aria-hidden="true"
              >
                <User size={20} />
              </span>
              <h2 className="mt-4 text-lg font-bold text-navy-950">
                {operationsHead.title}
              </h2>
              {operationsHead.name && (
                <p className="mt-1 text-sm font-semibold text-navy-950">{operationsHead.name}</p>
              )}
              <p className="mt-1.5 text-sm text-muted">{operationsHead.responsibility}</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-[#EAF1FA] py-12 lg:py-16">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 rounded-panel bg-gradient-to-br from-[#123A66] to-[#0B1F3A] px-6 py-10 text-white shadow-soft sm:px-10 lg:flex-row lg:items-center lg:px-14">
              <div>
                <Eyebrow tone="dark">Connect With Leadership</Eyebrow>
                <h2 className="mt-4 text-white">Have a partnership or domain enquiry?</h2>
              </div>
              <Button to="/contact" variant="gold" arrow className="w-fit shrink-0">
                Get in Touch
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
