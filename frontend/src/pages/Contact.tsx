import { CheckCircle2, AlertCircle } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/motion/Reveal'
import { divisions } from '../data/divisions'

type FormValues = {
  name: string
  email: string
  division: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = {
  name: '',
  email: '',
  division: '',
  message: '',
}

export default function Contact() {
  const [searchParams] = useSearchParams()
  const [values, setValues] = useState<FormValues>(() => {
    const preselected = searchParams.get('division') ?? ''
    const isValidDivision = divisions.some((d) => d.name === preselected)
    return { ...initialValues, division: isValidDivision ? preselected : '' }
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const preselected = searchParams.get('division') ?? ''
    if (preselected && divisions.some((d) => d.name === preselected)) {
      setValues((current) => ({ ...current, division: preselected }))
    }
  }, [searchParams])

  function validate(nextValues: FormValues): FormErrors {
    const nextErrors: FormErrors = {}
    if (!nextValues.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!nextValues.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextValues.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!nextValues.division) nextErrors.division = 'Please select a division.'
    if (!nextValues.message.trim()) nextErrors.message = 'Please enter your message.'
    return nextErrors
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setNotice(null)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitting(true)
      try {
        const apiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '')
        if (!apiUrl) {
          setNotice({ type: 'error', text: 'Unable to send: VITE_API_URL is not configured.' })
          return
        }

        const response = await fetch(`${apiUrl}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })
        const result = (await response.json()) as { message?: string }

        if (!response.ok) {
          setNotice({ type: 'error', text: result.message ?? 'Unable to send your message.' })
          return
        }

        setNotice({ type: 'success', text: result.message ?? 'Your message was sent successfully.' })
        setValues(initialValues)
      } catch {
        setNotice({ type: 'error', text: 'Unable to send your message. Please try again.' })
      } finally {
        setSubmitting(false)
      }
    }
  }

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  const fieldClass =
    'mt-2 min-h-[44px] w-full rounded-btn border border-navy-950/20 bg-white px-4 py-2.5 text-sm text-navy-950 outline-none transition-shadow focus:border-navy-950 focus:ring-2 focus:ring-navy-950/10'

  return (
    <main id="main-content">
      {/* Compact Hero */}
      <section className="bg-surface pb-10 pt-4 lg:pb-12 lg:pt-6">
        <div className="container-shell">
          <div className="rounded-panel border border-navy-950/[0.08] bg-gradient-to-br from-[#123A66] to-[#0B1F3A] px-6 py-10 text-white shadow-soft sm:px-10 lg:px-14 lg:py-14">
            <Eyebrow tone="dark">Contact</Eyebrow>
            <h1 className="mt-5 text-white">
              Start a{' '}
              <span className="relative inline-block">
                <span>conversation</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-0 h-1.5 rounded-full bg-gold-500/80"
                />
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-white/80">
              Select a division and share the purpose of your enquiry with Brainwaves.
            </p>
          </div>
        </div>
      </section>

      {/* Two-Column Contact Section */}
      <section className="bg-white py-10 lg:py-14">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="h-full">
            <div className="flex h-full flex-col justify-between rounded-card border border-navy-950/[0.08] bg-surface p-6 shadow-soft sm:p-8">
              <div>
                <h2 className="text-2xl font-bold text-navy-950">Division Routing</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Choose the domain that best matches your enquiry, or click a division below to pre-select it.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {divisions.map((division) => {
                    const selected = values.division === division.name
                    return (
                      <li key={division.route}>
                        <button
                          type="button"
                          onClick={() => updateField('division', division.name)}
                          className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950 ${
                            selected
                              ? 'border-navy-950 bg-white font-semibold text-navy-950 shadow-sm'
                              : 'border-navy-950/[0.08] bg-white/70 text-body hover:bg-white'
                          }`}
                        >
                          <span
                            className={`h-2.5 w-2.5 shrink-0 rounded-full ${division.accentClass}`}
                            aria-hidden="true"
                          />
                          <span className="flex-1">{division.name}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="mt-6 border-t border-navy-950/[0.08] pt-5">
                <Link
                  to="/about"
                  className="text-sm font-semibold text-navy-950 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-950"
                >
                  Learn more about our four pillars
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <form
              className="flex h-full flex-col justify-between rounded-card border border-navy-950/[0.08] bg-white p-6 shadow-soft sm:p-8"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-navy-950" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className={fieldClass}
                    value={values.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-sm text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-semibold text-navy-950" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={fieldClass}
                    value={values.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-sm text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label className="text-sm font-semibold text-navy-950" htmlFor="division">
                  Division
                </label>
                <select
                  id="division"
                  name="division"
                  className={fieldClass}
                  value={values.division}
                  onChange={(event) => updateField('division', event.target.value)}
                  aria-invalid={Boolean(errors.division)}
                  aria-describedby={errors.division ? 'division-error' : undefined}
                >
                  <option value="">Select a division</option>
                  {divisions.map((division) => (
                    <option key={division.route} value={division.name}>
                      {division.name}
                    </option>
                  ))}
                </select>
                {errors.division && (
                  <p id="division-error" className="mt-1.5 text-sm text-red-700">
                    {errors.division}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label className="text-sm font-semibold text-navy-950" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className={`${fieldClass} resize-y py-3`}
                  value={values.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-sm text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              {notice && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-btn border px-4 py-3 text-sm font-medium ${
                    notice.type === 'success'
                      ? 'border-impact/30 bg-impact/10 text-navy-950'
                      : 'border-red-700/30 bg-red-50 text-red-800'
                  }`}
                >
                  {notice.type === 'success' ? (
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-impact" aria-hidden="true" />
                  ) : (
                    <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-700" aria-hidden="true" />
                  )}
                  <span>{notice.text}</span>
                </div>
              )}

              <Button type="submit" variant="primary" arrow disabled={submitting} className="mt-6">
                {submitting ? 'Submitting...' : 'Submit enquiry'}
              </Button>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
