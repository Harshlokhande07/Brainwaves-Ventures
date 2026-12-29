import {
  ArrowRight,
  ChevronDown,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Menu,
  Rocket,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { divisions } from '../../data/divisions'
import ScrollProgress from '../motion/ScrollProgress'

const primaryLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Contact', to: '/contact' },
]

const divisionIcons: Record<string, { icon: LucideIcon; bg: string }> = {
  '/technologies': { icon: Cpu, bg: 'bg-technologies/10 text-technologies' },
  '/education': { icon: GraduationCap, bg: 'bg-education/10 text-education' },
  '/innovation': { icon: Rocket, bg: 'bg-innovation/10 text-innovation' },
  '/social-impact': { icon: HeartHandshake, bg: 'bg-impact/10 text-impact' },
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [divisionsOpen, setDivisionsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const dropdownRef = useRef<HTMLLIElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const isDivisionActive = divisions.some((d) => d.route === location.pathname)

  useEffect(() => {
    setMobileOpen(false)
    setDivisionsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        setDivisionsOpen(false)
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDivisionsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    const drawer = drawerRef.current
    const focusables = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    )
    const first = focusables?.[0]
    const last = focusables?.[focusables.length - 1]
    first?.focus()

    function trapFocus(event: KeyboardEvent) {
      if (event.key !== 'Tab' || !first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', trapFocus)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', trapFocus)
      menuButtonRef.current?.focus()
    }
  }, [mobileOpen])

  const pillTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 380, damping: 32 }

  const navLinkClass = (isActive: boolean) =>
    `relative inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm transition-colors duration-200 hover:bg-[#EAF1FA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950 ${
      isActive ? 'font-semibold text-navy-950' : 'font-medium text-muted hover:text-navy-950'
    }`

  const ctaButtonClass =
    'group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-br from-[#123A66] to-[#0B1F3A] py-1.5 pl-5 pr-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_10px_24px_rgba(11,31,58,0.22)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-950'

  return (
    <header className="sticky top-0 z-50 bg-[#EAF1FA] px-4 pb-2 pt-4 sm:px-6 lg:px-8">
      <ScrollProgress />
      <nav
        className={`mx-auto flex max-w-[1280px] items-center justify-between rounded-[16px] border border-[#0B1F3A]/10 px-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'h-16 bg-white/90 shadow-[0_14px_36px_rgba(11,31,58,0.16)] backdrop-blur-md'
            : 'h-20 bg-white shadow-[0_10px_30px_rgba(11,31,58,0.10)]'
        }`}
        aria-label="Primary navigation"
      >
        <NavLink
          to="/"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-950"
          aria-label="Brainwaves Labs — Innovation with Intelligence. Growth with Seva. Home"
        >
          <img
            src="/brainwaves-logo.png"
            alt="Brainwaves Labs — Innovation with Intelligence. Growth with Seva."
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled
                ? 'h-12 max-w-[200px] sm:h-13 sm:max-w-[230px]'
                : 'h-14 max-w-[230px] sm:h-16 sm:max-w-[270px]'
            }`}
          />
        </NavLink>

        <ul className="hidden items-center gap-1 lg:flex">
          <li>
            <NavLink to="/" className={({ isActive }) => navLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={pillTransition}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#EAF1FA]"
                    />
                  )}
                  <span className="relative z-10">Home</span>
                </>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={pillTransition}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#EAF1FA]"
                    />
                  )}
                  <span className="relative z-10">About</span>
                </>
              )}
            </NavLink>
          </li>

          <li
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDivisionsOpen(true)}
            onMouseLeave={() => setDivisionsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={divisionsOpen}
              aria-haspopup="true"
              onClick={() => setDivisionsOpen((prev) => !prev)}
              className={navLinkClass(isDivisionActive)}
            >
              {isDivisionActive && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={pillTransition}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#EAF1FA]"
                />
              )}
              <span className="relative z-10">Divisions</span>
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`relative z-10 ml-1 transition-transform duration-200 ${
                  divisionsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {divisionsOpen && (
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: 6 }}
                  transition={{ duration: reduceMotion ? 0 : 0.18, ease: 'easeOut' }}
                  className="absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-2.5"
                >
                  <div className="rounded-2xl border border-[#0B1F3A]/10 bg-white p-2 shadow-[0_14px_36px_rgba(11,31,58,0.14)]">
                    {divisions.map((division) => {
                      const iconMeta = divisionIcons[division.route]
                      const Icon = iconMeta.icon
                      return (
                        <NavLink
                          key={division.route}
                          to={division.route}
                          className={({ isActive }) =>
                            `flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#EAF1FA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy-950 ${
                              isActive ? 'bg-[#EAF1FA] font-semibold text-navy-950' : 'text-body'
                            }`
                          }
                        >
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${iconMeta.bg}`}
                            aria-hidden="true"
                          >
                            <Icon size={17} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-navy-950">
                              {division.shortName}
                            </p>
                            <p className="text-xs leading-snug text-muted">{division.focus}</p>
                          </div>
                        </NavLink>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          <li>
            <NavLink to="/leadership" className={({ isActive }) => navLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={pillTransition}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#EAF1FA]"
                    />
                  )}
                  <span className="relative z-10">Leadership</span>
                </>
              )}
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" className={({ isActive }) => navLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={pillTransition}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#EAF1FA]"
                    />
                  )}
                  <span className="relative z-10">Contact</span>
                </>
              )}
            </NavLink>
          </li>
        </ul>

        <div className="hidden lg:block">
          <Link to="/contact" className={ctaButtonClass}>
            <span>Get in Touch</span>
            <span
              className="grid h-8 w-8 place-items-center rounded-full bg-gold-500 text-navy-950"
              aria-hidden="true"
            >
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-[3px]"
              />
            </span>
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full text-navy-950 transition-colors hover:bg-[#EAF1FA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, x: '100%' }}
            animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: '100%' }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto bg-white px-5 pb-8 pt-5 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#0B1F3A]/10 pb-4">
              <NavLink
                to="/"
                className="flex items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy-950"
                onClick={() => setMobileOpen(false)}
              >
                <img
                  src="/brainwaves-logo.png"
                  alt="Brainwaves Labs"
                  className="h-12 w-auto object-contain"
                />
              </NavLink>
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full text-navy-950 hover:bg-[#EAF1FA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy-950"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
              >
                <X size={24} />
              </button>
            </div>

            <ul className="mt-6 space-y-1.5">
              {primaryLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center rounded-full px-4 py-2.5 text-base transition-colors ${
                        isActive
                          ? 'bg-[#EAF1FA] font-semibold text-navy-950'
                          : 'font-medium text-muted hover:bg-[#EAF1FA] hover:text-navy-950'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#0B1F3A]/10 pt-5">
              <p className="px-2 text-xs font-semibold uppercase tracking-eyebrow text-muted">
                Divisions
              </p>
              <ul className="mt-3 space-y-2">
                {divisions.map((division) => {
                  const iconMeta = divisionIcons[division.route]
                  const Icon = iconMeta.icon
                  return (
                    <li key={division.route}>
                      <NavLink
                        to={division.route}
                        className={({ isActive }) =>
                          `flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                            isActive
                              ? 'bg-[#EAF1FA] font-semibold text-navy-950'
                              : 'text-body hover:bg-[#EAF1FA]'
                          }`
                        }
                      >
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${iconMeta.bg}`}
                          aria-hidden="true"
                        >
                          <Icon size={17} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-navy-950">
                            {division.shortName}
                          </p>
                          <p className="text-xs leading-snug text-muted">{division.focus}</p>
                        </div>
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="mt-auto pt-8">
              <Link to="/contact" className={`${ctaButtonClass} w-full justify-between pl-6 pr-2.5`}>
                <span>Get in Touch</span>
                <span
                  className="grid h-8 w-8 place-items-center rounded-full bg-gold-500 text-navy-950"
                  aria-hidden="true"
                >
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-[3px]"
                  />
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
