import {
  Briefcase,
  ChevronDown,
  Compass,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Rocket,
  Sparkles,
} from 'lucide-react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import type { MouseEvent } from 'react'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'
import SectionHeading from '../components/ui/SectionHeading'
import ImageCard from '../components/ui/ImageCard'
import ArticleCard from '../components/ui/ArticleCard'
import FloatingCard from '../components/ui/FloatingCard'
import Reveal from '../components/motion/Reveal'
import { divisions } from '../data/divisions'

const divisionImages: Record<string, { src: string; alt: string }> = {
  '/technologies': {
    src: '/images/division-tech.jpg',
    alt: 'Modern engineering workstation with data visualization and IoT hardware',
  },
  '/education': {
    src: '/images/division-education.jpg',
    alt: 'Mentor and students collaborating with digital learning tools',
  },
  '/innovation': {
    src: '/images/division-innovation.jpg',
    alt: 'Founders reviewing product prototypes in an innovation lab',
  },
  '/social-impact': {
    src: '/images/division-impact.jpg',
    alt: 'Community artisan workshop and solar sustainability initiative',
  },
}

const floatingMeta: Record<
  string,
  {
    icon: typeof Cpu
    accent: string
    pos: string
    delay: number
    floatDuration: number
    factor: number
  }
> = {
  '/technologies': {
    icon: Cpu,
    accent: 'bg-technologies/10 text-technologies',
    pos: 'sm:right-6 sm:top-6 lg:right-8 lg:top-8',
    delay: 0.25,
    floatDuration: 4.8,
    factor: 1,
  },
  '/education': {
    icon: GraduationCap,
    accent: 'bg-education/10 text-education',
    pos: 'sm:left-6 sm:top-24 lg:left-8 lg:top-28',
    delay: 0.37,
    floatDuration: 5.3,
    factor: -0.8,
  },
  '/innovation': {
    icon: Rocket,
    accent: 'bg-innovation/10 text-innovation',
    pos: 'sm:right-8 sm:bottom-24 lg:right-10 lg:bottom-24',
    delay: 0.49,
    floatDuration: 5.0,
    factor: 0.7,
  },
  '/social-impact': {
    icon: HeartHandshake,
    accent: 'bg-impact/10 text-impact',
    pos: 'sm:left-8 sm:bottom-6 lg:left-12 lg:bottom-8',
    delay: 0.61,
    floatDuration: 5.6,
    factor: -1,
  },
}

const missionCards = [
  {
    title: 'Vision',
    description:
      'Grow with Wisdom — thoughtful judgment and informed progress across every domain.',
    icon: <Lightbulb size={20} aria-hidden="true" />,
    imageSrc: '/images/card-vision.jpg',
    imageAlt: 'Modern architectural skyline at dawn representing long-term vision',
  },
  {
    title: 'Mission',
    description:
      'Lead with Purpose — clear direction connecting technology, education and innovation.',
    icon: <Compass size={20} aria-hidden="true" />,
    imageSrc: '/images/card-mission.jpg',
    imageAlt: 'Professionals and researchers collaborating in a modern workspace',
  },
  {
    title: 'Values',
    description:
      'Serve with Humanity — Ideas, Innovation and Seva centered on community outcomes.',
    icon: <HeartHandshake size={20} aria-hidden="true" />,
    imageSrc: '/images/division-impact.jpg',
    imageAlt: 'Community initiative focused on empowerment and sustainability',
  },
]

const whyThisName = [
  { text: 'AI, Data Science and technology.', icon: Cpu },
  { text: 'Education and research.', icon: GraduationCap },
  { text: 'Business and consultancy.', icon: Briefcase },
  { text: 'Social initiatives and community development.', icon: HeartHandshake },
]

export default function Home() {
  const reduceMotion = useReducedMotion()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 })

  const parallaxPosX = useTransform(smoothX, [-0.5, 0.5], [-7, 7])
  const parallaxNegX = useTransform(smoothX, [-0.5, 0.5], [7, -7])
  const parallaxPosY = useTransform(smoothY, [-0.5, 0.5], [-5, 5])
  const parallaxNegY = useTransform(smoothY, [-0.5, 0.5], [5, -5])

  function handleHeroMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || window.innerWidth < 1024) return
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  function handleHeroMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <main id="main-content">
      {/* 1. Hero Panel */}
      <section className="bg-surface pb-10 pt-3 lg:pb-14 lg:pt-5">
        <div className="container-shell">
          <div
            onMouseMove={handleHeroMouseMove}
            onMouseLeave={handleHeroMouseLeave}
            className="relative overflow-hidden rounded-panel border border-navy-950/[0.08] bg-white shadow-soft"
          >
            <div className="relative lg:min-h-[540px]">
              {/* Right 55% Full-Height Masked Image */}
              <div className="relative h-[320px] sm:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[55%]">
                <motion.img
                  src="/images/hero-brainwaves.jpg"
                  alt="Sustainable smart campus and innovation landscape"
                  width={1344}
                  height={756}
                  initial={reduceMotion ? false : { scale: 1.08, opacity: 0.8 }}
                  animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                  className="h-full w-full object-cover [mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_100%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_100%)]"
                />

                {/* Desktop & Tablet Floating Cards on Image */}
                {divisions.map((division) => {
                  const meta = floatingMeta[division.route]
                  const Icon = meta.icon
                  const isPositive = meta.factor > 0
                  return (
                    <FloatingCard
                      key={division.route}
                      to={division.route}
                      title={division.shortName}
                      subtitle={division.focus}
                      icon={<Icon size={18} />}
                      accentClass={meta.accent}
                      delay={meta.delay}
                      floatDuration={meta.floatDuration}
                      parallaxX={isPositive ? parallaxPosX : parallaxNegX}
                      parallaxY={isPositive ? parallaxPosY : parallaxNegY}
                      className={`absolute z-10 hidden w-[235px] sm:block lg:w-[245px] ${meta.pos}`}
                    />
                  )
                })}
              </div>

              {/* Left Content Column */}
              <div className="relative z-10 px-6 pb-8 pt-8 sm:px-10 sm:pt-10 lg:w-[52%] lg:py-16 lg:pl-14 lg:pr-8">
                <Eyebrow icon={<Sparkles size={14} />}>
                  Brainwaves Ventures
                </Eyebrow>

                <h1 className="mt-6 text-[clamp(2rem,3.6vw,3.35rem)] font-bold leading-[1.08] text-navy-950">
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={reduceMotion ? false : { y: '100%', opacity: 0 }}
                      animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0, ease: 'easeOut' }}
                    >
                      Grow with Wisdom.
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={reduceMotion ? false : { y: '100%', opacity: 0 }}
                      animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
                    >
                      Lead with Purpose.
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={reduceMotion ? false : { y: '100%', opacity: 0 }}
                      animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.24, ease: 'easeOut' }}
                    >
                      Serve with{' '}
                      <span className="whitespace-nowrap">
                        <span className="relative inline-block pb-1.5">
                          <span>Humanity</span>
                          <motion.span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-[3px] origin-left rounded-full bg-gold-500"
                            initial={reduceMotion ? false : { scaleX: 0 }}
                            animate={reduceMotion ? undefined : { scaleX: 1 }}
                            transition={{ duration: 0.5, delay: 0.45, ease: 'easeOut' }}
                          />
                        </span>
                        .
                      </span>
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.35, ease: 'easeOut' }}
                  className="mt-5 max-w-lg text-base leading-[1.7] text-muted sm:text-lg"
                >
                  Technology with Purpose. Innovation with Humanity — uniting four connected verticals across intelligence, learning, enterprise and service.
                </motion.p>

                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.45, ease: 'easeOut' }}
                  className="mt-8 flex flex-col gap-3 sm:flex-row"
                >
                  <Button href="#divisions" variant="primary" arrow>
                    Explore Divisions
                  </Button>
                  <Button to="/contact" variant="ghost">
                    Contact Us
                  </Button>
                </motion.div>

                {/* Mobile 2-Column Stacked Division Cards */}
                <div className="mt-8 grid grid-cols-2 gap-3 sm:hidden">
                  {divisions.map((division) => {
                    const meta = floatingMeta[division.route]
                    const Icon = meta.icon
                    return (
                      <FloatingCard
                        key={division.route}
                        to={division.route}
                        title={division.shortName}
                        subtitle={division.focus}
                        icon={<Icon size={16} />}
                        accentClass={meta.accent}
                        delay={0}
                      />
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Slim Bottom Strip */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-navy-950/[0.08] bg-surface/90 px-6 py-3.5 sm:px-10 lg:px-14">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-950">
                IDEAS • INNOVATION • SEVA
              </p>
              <a
                href="#why-brainwaves"
                className="group inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-950"
              >
                <span>Scroll to explore</span>
                <motion.span
                  aria-hidden="true"
                  animate={reduceMotion ? undefined : { y: [0, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ChevronDown size={15} />
                </motion.span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About / Mission */}
      <section className="section-shell bg-white">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Our Mission"
              eyebrowIcon={<Compass size={14} />}
              title="One organization, built around"
              highlight="Humanity"
              description="Brainwaves brings technology, education, innovation and social impact together under a shared commitment to thoughtful growth and meaningful service."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/about" variant="primary" arrow>
                Learn More
              </Button>
              <Button to="/contact" variant="ghost">
                Contact Us
              </Button>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-3">
            {missionCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.08} className="h-full">
                <ImageCard
                  title={card.title}
                  description={card.description}
                  icon={card.icon}
                  imageSrc={card.imageSrc}
                  imageAlt={card.imageAlt}
                  className="h-full"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Name? (4-item icon row before divisions) */}
      <section id="why-brainwaves" className="section-shell border-y border-navy-950/[0.06] bg-[#EAF1FA]">
        <div className="container-shell">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Eyebrow>Why This Name?</Eyebrow>
            <p className="text-sm font-medium text-muted">
              IDEAS • INNOVATION • SEVA — Technology with Purpose. Innovation with Humanity.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyThisName.map(({ text, icon: Icon }, index) => (
              <Reveal key={text} delay={index * 0.08} className="h-full">
                <div className="flex h-full items-center gap-4 rounded-card border border-navy-950/[0.08] bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-hover">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-950 text-gold-400"
                    aria-hidden="true"
                  >
                    <Icon size={20} />
                  </span>
                  <p className="text-sm font-semibold leading-snug text-navy-950">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Four Divisions */}
      <section id="divisions" className="section-shell bg-[#FBF7EC]">
        <div className="container-shell">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Divisions"
              title="Four domains,"
              highlight="one purpose"
              description="Explore how Brainwaves applies technology, learning, entrepreneurship and community impact."
            />
            <Button to="/about" variant="ghost" arrow className="w-fit shrink-0 lg:mb-1">
              Why Brainwaves Labs
            </Button>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {divisions.map((division, index) => {
              const image = divisionImages[division.route]
              const Icon = floatingMeta[division.route].icon
              return (
                <Reveal key={division.route} delay={index * 0.08} className="h-full">
                  <ArticleCard
                    to={division.route}
                    tag={`Division ${division.number}`}
                    title={division.name}
                    summary={division.focus}
                    icon={<Icon size={18} />}
                    imageSrc={image?.src}
                    imageAlt={image?.alt}
                    accentClass={division.accentClass}
                  />
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. CTA Band */}
      <section className="section-shell bg-white">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 rounded-panel bg-gradient-to-br from-[#123A66] to-[#0B1F3A] px-6 py-10 text-white shadow-soft sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-12">
              <div className="max-w-2xl">
                <Eyebrow tone="dark">Start a Conversation</Eyebrow>
                <h2 className="mt-4 text-white">Explore how we can work together.</h2>
                <p className="mt-3 text-base leading-[1.7] text-white/80">
                  Connect with our team across Technology, Education, Innovation, or Social Impact.
                </p>
              </div>
              <Button to="/contact" variant="gold" arrow className="w-fit shrink-0">
                Contact Us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
