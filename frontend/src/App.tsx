import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'

const Home = lazy(() => import('./pages/Home'))
const DivisionPage = lazy(() => import('./pages/DivisionPage'))
const About = lazy(() => import('./pages/About'))
const Leadership = lazy(() => import('./pages/Leadership'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const NotFound = lazy(() => import('./pages/NotFound'))

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Brainwaves Ventures',
    description: 'Grow with Wisdom. Lead with Purpose. Serve with Humanity.',
  },
  '/about': {
    title: 'About | Brainwaves Ventures',
    description: 'Learn about Brainwaves Ventures, its purpose and its values: Wisdom, Purpose and Humanity.',
  },
  '/leadership': {
    title: 'Leadership | Brainwaves Ventures',
    description: 'View the Brainwaves Ventures corporate management structure.',
  },
  '/contact': {
    title: 'Contact | Brainwaves Ventures',
    description: 'Contact Brainwaves Ventures and select a division for your enquiry.',
  },
  '/technologies': {
    title: 'Brainwaves Technologies',
    description: 'Explore Brainwaves Technologies across AI, data science, software, IT and IoT.',
  },
  '/education': {
    title: 'Brainwaves Education',
    description: 'Explore Brainwaves Education across EdTech, training, research and skill development.',
  },
  '/innovation': {
    title: 'Brainwaves Innovation',
    description: 'Explore Brainwaves Innovation across startups, incubation, entrepreneurship and manufacturing.',
  },
  '/social-impact': {
    title: 'Brainwaves Social Impact',
    description: 'Explore Brainwaves Social Impact across community initiatives, sustainability and rural development.',
  },
  '/privacy': {
    title: 'Privacy Policy | Brainwaves Ventures',
    description: 'Privacy Policy for Brainwaves Ventures website enquiries.',
  },
  '/terms': {
    title: 'Terms of Use | Brainwaves Ventures',
    description: 'Terms of Use for the Brainwaves Ventures website.',
  },
  '/404': {
    title: 'Page Not Found | Brainwaves Ventures',
    description: 'The requested page could not be found.',
  },
}

function RouteEffects() {
  const location = useLocation()

  useEffect(() => {
    const meta = pageMeta[location.pathname] ?? pageMeta['/404']
    document.title = meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description)
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', meta.title)
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', meta.description)

    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash])

  return null
}

export default function App() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <RouteEffects />
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-btn bg-navy-950 px-4 py-3 text-sm font-bold text-white focus:translate-y-0"
        >
          Skip to main content
        </a>
        <Navbar />
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeOut' }}
            className="flex-1"
          >
            <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/leadership" element={<Leadership />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/technologies" element={<DivisionPage divisionRoute="/technologies" />} />
                <Route path="/education" element={<DivisionPage divisionRoute="/education" />} />
                <Route path="/innovation" element={<DivisionPage divisionRoute="/innovation" />} />
                <Route path="/social-impact" element={<DivisionPage divisionRoute="/social-impact" />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
        <Footer />
      </div>
    </MotionConfig>
  )
}
