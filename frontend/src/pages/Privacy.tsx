import Eyebrow from '../components/ui/Eyebrow'
import Button from '../components/ui/Button'

export default function Privacy() {
  return (
    <main id="main-content">
      <section className="bg-surface pb-10 pt-4 lg:pb-12 lg:pt-6">
        <div className="container-shell">
          <div className="rounded-panel border border-navy-950/[0.08] bg-gradient-to-br from-[#123A66] to-[#0B1F3A] px-6 py-10 text-white shadow-soft sm:px-10 lg:px-14 lg:py-14">
            <Eyebrow tone="dark">Legal</Eyebrow>
            <h1 className="mt-5 text-white">Privacy Policy</h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-white/80">
              How Brainwaves Ventures handles enquiries and information submitted through this website.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl space-y-8 rounded-card border border-navy-950/[0.08] bg-surface p-6 shadow-soft sm:p-10">
            <div>
              <h2 className="text-2xl font-bold text-navy-950">1. Information We Collect</h2>
              <p className="mt-3 text-base leading-[1.7] text-body">
                When you submit an enquiry through our Contact page, we collect your name, email address, selected division, and message so our team can respond to your request.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-navy-950">2. How We Use Information</h2>
              <p className="mt-3 text-base leading-[1.7] text-body">
                Submitted details are used solely to review and respond to your enquiry across the relevant Brainwaves division. We do not sell or rent personal information to third parties.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-navy-950">3. Data Retention & Requests</h2>
              <p className="mt-3 text-base leading-[1.7] text-body">
                You may request updates or removal of your submitted enquiry details at any time by reaching out through our Contact page.
              </p>
            </div>
            <div className="pt-2">
              <Button to="/contact" variant="primary" arrow>
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
