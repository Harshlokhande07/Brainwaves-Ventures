import {
  Briefcase,
  Compass,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
} from 'lucide-react'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'
import SectionHeading from '../components/ui/SectionHeading'
import ImageCard from '../components/ui/ImageCard'
import Reveal from '../components/motion/Reveal'

const whyThisName = [
  {
    number: '01',
    text: 'AI, Data Science and technology.',
    icon: Cpu,
  },
  {
    number: '02',
    text: 'Education and research.',
    icon: GraduationCap,
  },
  {
    number: '03',
    text: 'Business and consultancy.',
    icon: Briefcase,
  },
  {
    number: '04',
    text: 'Social initiatives and community development.',
    icon: HeartHandshake,
  },
]

const pillars = [
  {
    title: 'Vision',
    description:
      'Grow with Wisdom — thoughtful judgment and informed decision-making guide how we learn, build and grow.',
    icon: <Lightbulb size={20} aria-hidden="true" />,
    imageSrc: '/images/card-vision.jpg',
    imageAlt: 'Modern architectural skyline at dawn representing long-term vision',
  },
  {
    title: 'Mission',
    description:
      'Lead with Purpose — clear direction and responsibility shape our leadership across every domain.',
    icon: <Compass size={20} aria-hidden="true" />,
    imageSrc: '/images/card-mission.jpg',
    imageAlt: 'Professionals and researchers collaborating in a modern workspace',
  },
  {
    title: 'Values',
    description:
      'Serve with Humanity — Ideas, Innovation and Seva keep human needs and community outcomes central.',
    icon: <HeartHandshake size={20} aria-hidden="true" />,
    imageSrc: '/images/division-impact.jpg',
    imageAlt: 'Community initiative focused on empowerment and sustainability',
  },
]

export default function About() {
  return (
    <main id="main-content">
      {/* Compact Hero */}
      <section className="bg-surface pb-12 pt-4 lg:pb-16 lg:pt-6">
        <div className="container-shell">
          <div className="grid items-center gap-8 overflow-hidden rounded-panel border border-navy-950/[0.08] bg-gradient-to-br from-[#123A66] to-[#0B1F3A] p-7 text-white shadow-soft sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-14">
            <div>
              <Eyebrow tone="dark">About Brainwaves Ventures</Eyebrow>
              <h1 className="mt-5 text-white">
                Grow with Wisdom.{' '}
                <span>
                  Lead with{' '}
                  <span className="relative inline-block pb-1.5">
                    <span>Purpose.</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 -z-0 h-1.5 rounded-full bg-gold-500/80"
                    />
                  </span>
                </span>
              </h1>
              <p className="mt-5 text-xs font-semibold uppercase tracking-eyebrow text-gold-400">
                IDEAS • INNOVATION • SEVA
              </p>
              <p className="mt-3 max-w-2xl text-base leading-[1.7] text-white/80">
                Technology with Purpose. Innovation with Humanity. Serve with Humanity across technology, education, innovation and social impact.
              </p>
            </div>

            <div className="relative h-64 overflow-hidden rounded-card border border-white/10 sm:h-72 lg:h-80">
              <img
                src="/images/card-mission.jpg"
                alt="Brainwaves collaborative research and strategy workspace"
                width={864}
                height={1152}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why This Name? */}
      <section className="section-shell bg-[#EAF1FA]">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Why This Name?"
              title="Four pillars behind"
              highlight="Brainwaves"
              description="Connecting technology, research, enterprise consultancy, and community development under one shared purpose."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyThisName.map(({ number, text, icon: Icon }, index) => (
              <Reveal key={number} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-card border border-navy-950/[0.08] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-hover">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-950 text-gold-400">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-navy-950 px-3 py-1 text-xs font-semibold text-gold-400">
                      {number}
                    </span>
                  </div>
                  <p className="mt-5 text-base font-semibold leading-relaxed text-navy-950">
                    {text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision, Mission & Values */}
      <section className="section-shell bg-[#FBF7EC]">
        <div className="container-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Our Foundation"
              title="Ideas. Innovation."
              highlight="Seva."
              description="A unified commitment to thoughtful growth, purposeful leadership and meaningful service."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.08} className="h-full">
                <ImageCard
                  title={pillar.title}
                  description={pillar.description}
                  icon={pillar.icon}
                  imageSrc={pillar.imageSrc}
                  imageAlt={pillar.imageAlt}
                  className="h-full min-h-[340px]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container-shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-8 rounded-panel bg-gradient-to-br from-[#123A66] to-[#0B1F3A] px-6 py-10 text-white shadow-soft sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-12">
              <div className="max-w-2xl">
                <Eyebrow tone="dark">Work With Us</Eyebrow>
                <h2 className="mt-4 text-white">Explore our divisions or connect with our team.</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  to="/leadership"
                  variant="ghost"
                  className="!border-white/70 !bg-white !text-navy-950 hover:!bg-[#EAF1FA]"
                >
                  View Leadership
                </Button>
                <Button to="/contact" variant="gold" arrow>
                  Get in Touch
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
