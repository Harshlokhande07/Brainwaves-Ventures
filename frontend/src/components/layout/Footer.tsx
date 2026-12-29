import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { divisions } from '../../data/divisions'

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  const linkClass =
    'inline-flex min-h-[44px] items-center text-[14px] leading-snug text-white/80 transition-colors hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 lg:min-h-0 lg:py-0.5'

  return (
    <footer className="mt-auto bg-gradient-to-br from-[#123A66] to-[#0B1F3A] text-white">
      <div className="container-shell pb-6 pt-8 sm:pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.45fr_0.75fr_0.9fr_1fr] lg:gap-8">
          <div className="col-span-2 flex flex-col items-start gap-4 lg:col-span-1">
            <Link
              to="/"
              className="inline-flex w-[190px] items-center justify-center rounded-xl bg-white px-3 py-1.5 shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
              aria-label="Brainwaves Labs home"
            >
              <img
                src="/brainwaves-logo.png"
                alt="Brainwaves Labs — Innovation with Intelligence. Growth with Seva."
                className="h-auto w-full object-contain"
              />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold-400">
              IDEAS • INNOVATION • SEVA
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              Technology with Purpose. Innovation with Humanity.
            </p>
          </div>

          <nav aria-label="Explore navigation" className="col-span-1">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-eyebrow text-gold-400">
              Explore
            </p>
            <ul className="space-y-[10px]">
              {exploreLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Divisions navigation" className="col-span-1">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-eyebrow text-gold-400">
              Divisions
            </p>
            <ul className="space-y-[10px]">
              {divisions.map((division) => (
                <li key={division.route}>
                  <Link to={division.route} className={linkClass}>
                    {division.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-eyebrow text-gold-400">
              Contact
            </p>
            <p className="text-sm leading-relaxed text-white/80">
              Have an enquiry across Technology, Education, Innovation, or Social Impact?
            </p>
            <Link
              to="/contact"
              className="group mt-3 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-gold-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 lg:min-h-0 lg:py-0.5"
            >
              <span>Send an enquiry</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-[13px] text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Brainwaves Ventures. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/privacy"
              className="inline-flex min-h-[44px] items-center hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 lg:min-h-0"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="inline-flex min-h-[44px] items-center hover:text-gold-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 lg:min-h-0"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
