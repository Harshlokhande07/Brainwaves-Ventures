import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Compass,
  Cpu,
  Database,
  Factory,
  FolderKanban,
  Globe,
  HeartHandshake,
  Laptop,
  Layers,
  Microscope,
  Rocket,
  Server,
  Sprout,
  Sun,
  User,
  Users,
  Wifi,
  type LucideIcon,
} from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { divisions, type Division } from '../data/divisions'
import DivisionIllustration from '../components/motion/DivisionIllustration'
import Reveal from '../components/motion/Reveal'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'
import SectionHeading from '../components/ui/SectionHeading'

type DivisionPageProps = {
  divisionRoute: Division['route']
}

const focusAreaIcons: Record<string, LucideIcon> = {
  'Artificial Intelligence': Cpu,
  'Data Science': Database,
  'Software Development': Code2,
  'Information Technology': Server,
  'Internet of Things': Wifi,
  'Educational Technology': Laptop,
  'Professional Training': BookOpen,
  Research: Microscope,
  'Skill Development': Award,
  'Education Consulting': Compass,
  'Startup Development': Rocket,
  Incubation: Layers,
  Entrepreneurship: Briefcase,
  Manufacturing: Factory,
  'Project Development': FolderKanban,
  'Women Empowerment': Users,
  'Rural Development': Sprout,
  Sustainability: Globe,
  'Community Initiatives': HeartHandshake,
  'Social Development': Sun,
}

export default function DivisionPage({ divisionRoute }: DivisionPageProps) {
  const division = divisions.find((item) => item.route === divisionRoute)
  const reduceMotion = useReducedMotion()

  if (!division) {
    return <Navigate to="/404" replace />
  }

  const otherDivisions = divisions.filter((item) => item.route !== division.route)
  const contactUrl = `/contact?division=${encodeURIComponent(division.name)}`

  return (
    <main id="main-content">
      {/* Compact Hero */}
      <section className="bg-surface pb-12 pt-4 lg:pb-16 lg:pt-6">
        <div className="container-shell">
          <div className="overflow-hidden rounded-panel border border-navy-950/[0.08] bg-white p-6 shadow-soft sm:p-10 lg:p-14">
            <Link
              to="/#divisions"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy-950 transition-colors hover:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-950"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to divisions</span>
            </Link>

            <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Eyebrow>Division {division.number}</Eyebrow>
                <motion.h1
                  className="mt-5 text-navy-950"
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                >
                  {division.name}
                </motion.h1>
                <motion.p
                  className="mt-5 max-w-2xl text-base leading-[1.7] text-muted sm:text-lg"
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
                >
                  {division.overview}
                </motion.p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button to={contactUrl} variant="primary" arrow>
                    Enquire About {division.shortName}
                  </Button>
                </div>
              </div>

              <motion.div
                className="flex h-48 items-center justify-center rounded-card border border-navy-950/[0.08] bg-surface p-4 sm:h-60 lg:h-72"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.12 }}
              >
                <DivisionIllustration division={division} />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services / Focus Areas Grid */}
      <section className="section-shell bg-white">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Focus Areas"
              title="Core services &"
              highlight="capabilities"
              description={division.focus}
            />
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            {division.focusAreas.map((area, index) => {
              const Icon = focusAreaIcons[area] ?? Layers
              return (
                <Reveal
                  key={area}
                  delay={index * 0.08}
                  className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
                >
                  <article className="flex h-full flex-col rounded-card border border-navy-950/[0.08] bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-hover">
                    <div className="flex items-center justify-between">
                      <span
                        className={`grid h-11 w-11 place-items-center rounded-xl text-white ${division.accentClass}`}
                        aria-hidden="true"
                      >
                        <Icon size={20} />
                      </span>
                      <span className={`text-xs font-bold ${division.textAccentClass}`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-navy-950">{area}</h3>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Director & Direct Enquiry */}
      <section className="bg-[#EAF1FA] py-12 lg:py-16">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="flex h-full flex-col justify-between gap-6 rounded-card border border-navy-950/[0.08] bg-gradient-to-br from-[#123A66] to-[#0B1F3A] p-7 text-white shadow-soft sm:p-9">
              <div>
                <Eyebrow tone="dark">Responsible Director</Eyebrow>
                <div className="mt-5 flex items-center gap-4">
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-400/30 bg-white/10 text-gold-400"
                    aria-hidden="true"
                  >
                    <User size={22} />
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {division.director ?? `Director, ${division.shortName}`}
                    </h2>
                    <p className="mt-1 text-sm text-white/80">
                      {division.director
                        ? `Director, ${division.shortName}`
                        : `Leading ${division.shortName} domain initiatives`}
                    </p>
                  </div>
                </div>
              </div>
              <Link
                to="/leadership"
                className="group inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-gold-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
              >
                <span>View full leadership structure</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <article className="flex h-full flex-col justify-between gap-6 rounded-card border border-navy-950/[0.08] bg-white p-7 shadow-soft sm:p-9">
              <div>
                <Eyebrow>Get in Touch</Eyebrow>
                <h2 className="mt-5 text-2xl font-bold text-navy-950">
                  Discuss {division.shortName}
                </h2>
                <p className="mt-3 text-base leading-[1.7] text-muted">
                  Share your requirements or partnership enquiry directly with our {division.shortName} team.
                </p>
              </div>
              <div className="mt-8">
                <Button to={contactUrl} variant="primary" arrow>
                  Contact Us
                </Button>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Explore Other Divisions */}
      <section className="section-shell bg-[#FBF7EC]">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Other Divisions"
              title="Explore connected"
              highlight="domains"
            />
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherDivisions.map((item, index) => (
              <Reveal key={item.route} delay={index * 0.08}>
                <Link
                  to={item.route}
                  className="group flex h-full flex-col rounded-card border border-navy-950/[0.08] bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-soft-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-950"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.accentClass}`} aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
                      Division {item.number}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-navy-950">{item.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.focus}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950">
                    <span>Learn More</span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
