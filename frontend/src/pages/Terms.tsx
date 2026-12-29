import Eyebrow from '../components/ui/Eyebrow'
import Button from '../components/ui/Button'

export default function Terms() {
  return (
    <main id="main-content">
      <section className="bg-surface pb-10 pt-4 lg:pb-12 lg:pt-6">
        <div className="container-shell">
          <div className="rounded-panel border border-navy-950/[0.08] bg-gradient-to-br from-[#123A66] to-[#0B1F3A] px-6 py-10 text-white shadow-soft sm:px-10 lg:px-14 lg:py-14">
            <Eyebrow tone="dark">Legal</Eyebrow>
            <h1 className="mt-5 text-white">Terms of Use</h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-white/80">
              General terms governing the use of the Brainwaves Ventures website.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl space-y-8 rounded-card border border-navy-950/[0.08] bg-surface p-6 shadow-soft sm:p-10">
            <div>
              <h2 className="text-2xl font-bold text-navy-950">1. Website Content</h2>
              <p className="mt-3 text-base leading-[1.7] text-body">
                All content, brand marks, and materials presented on this website are provided for general informational purposes regarding Brainwaves Ventures and its four divisions.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-navy-950">2. Acceptable Use</h2>
              <p className="mt-3 text-base leading-[1.7] text-body">
                You agree to use this website and its enquiry form lawfully and not to submit automated spam, misleading information, or harmful payloads.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-navy-950">3. Updates to Terms</h2>
              <p className="mt-3 text-base leading-[1.7] text-body">
                These terms may be updated periodically to reflect changes in our services or legal requirements.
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
