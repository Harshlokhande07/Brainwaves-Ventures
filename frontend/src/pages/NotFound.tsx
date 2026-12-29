import { ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'

export default function NotFound() {
  return (
    <main id="main-content" className="section-shell bg-surface">
      <div className="container-shell">
        <div className="mx-auto max-w-xl rounded-panel border border-navy-950/[0.08] bg-white px-6 py-14 text-center shadow-soft sm:px-10">
          <Eyebrow>404</Eyebrow>
          <h1 className="mt-5 text-navy-950">Page not found</h1>
          <p className="mt-4 text-base leading-[1.7] text-muted">
            The page you requested does not exist or may have moved.
          </p>
          <div className="mt-8 flex justify-center">
            <Button to="/" variant="primary">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Return Home</span>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
