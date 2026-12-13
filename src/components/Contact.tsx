import { useState, type FormEvent } from "react"
import { inquiryServices } from "@/data/services"
import { siteConfig } from "@/config/site"
import { buildInquiryMessage, buildWhatsAppUrl, digitsOnly, openWhatsApp } from "@/lib/whatsapp"
import { Headline, SectionLabel } from "@/components/ui"
import { cn } from "@/utils/cn"

interface FormState {
  name: string
  business: string
  whatsapp: string
  email: string
  service: string
  budget: string
  details: string
}

const empty: FormState = {
  name: "",
  business: "",
  whatsapp: "",
  email: "",
  service: "",
  budget: "",
  details: "",
}

type Errors = Partial<Record<keyof FormState, string>>

function validate(form: FormState): Errors {
  const errors: Errors = {}
  if (!form.name.trim()) errors.name = "Please enter your name."
  if (!form.business.trim()) errors.business = "Please enter your business or brand."
  if (digitsOnly(form.whatsapp).length < 8) errors.whatsapp = "Enter a WhatsApp number we can reach."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Enter a valid email address."
  if (!form.service) errors.service = "Select a service."
  if (form.details.trim().length < 8) errors.details = "Tell us a little about the project."
  return errors
}

export function Contact() {
  const [form, setForm] = useState<FormState>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState("")
  const [draft, setDraft] = useState("")
  const [copied, setCopied] = useState(false)

  const set = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const next = validate(form)
    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) {
      document.getElementById(`field-${first}`)?.focus()
      setStatus("Check the highlighted fields.")
      setDraft("")
      return
    }

    const message = buildInquiryMessage(form)
    const url = buildWhatsAppUrl(message)
    if (!url) {
      setDraft(message)
      setStatus("The inquiry is ready, but the studio WhatsApp number has not been added yet. Add it in src/config/site.ts, or copy the message below.")
      return
    }

    const opened = openWhatsApp(url)
    setDraft("")
    setStatus(
      opened
        ? "WhatsApp is opening with your inquiry. If nothing happened, allow pop-ups and send again."
        : "The browser blocked the new tab. Allow pop-ups for this site and send again.",
    )
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft)
      setCopied(true)
    } catch {
      setCopied(false)
      setStatus("Select the message below and copy it manually.")
    }
  }

  return (
    <section id="contact" className="bg-ink text-bone" aria-labelledby="contact-title">
      <div className="px-gutter grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionLabel index="06" label="Contact" light />
          <Headline
            id="contact-title"
            lines={["Let's build", "Something great."]}
            className="mt-5 text-[clamp(3rem,6.4vw,5.8rem)] leading-[0.88] text-bone"
          />
          <p className="mt-6 max-w-[36ch] text-[15px] leading-relaxed text-pretty text-bone/70">
            Have a brand, business, or idea in mind? Let's turn it into something people remember.
          </p>
          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="text-[11px] tracking-[0.18em] text-bone/40 uppercase">Founder</dt>
              <dd className="mt-1">{siteConfig.founder}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.18em] text-bone/40 uppercase">Studio</dt>
              <dd className="mt-1">{siteConfig.locationLine}</dd>
            </div>
          </dl>
        </div>

        <form className="lg:col-span-7" onSubmit={onSubmit} noValidate>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field
              id="field-name"
              label="Full Name"
              value={form.name}
              error={errors.name}
              autoComplete="name"
              onChange={(value) => set("name", value)}
            />
            <Field
              id="field-business"
              label="Business / Brand Name"
              value={form.business}
              error={errors.business}
              autoComplete="organization"
              onChange={(value) => set("business", value)}
            />
            <Field
              id="field-whatsapp"
              label="WhatsApp Number"
              value={form.whatsapp}
              error={errors.whatsapp}
              autoComplete="tel"
              inputMode="tel"
              onChange={(value) => set("whatsapp", value)}
            />
            <Field
              id="field-email"
              label="Email Address"
              value={form.email}
              error={errors.email}
              autoComplete="email"
              type="email"
              onChange={(value) => set("email", value)}
            />
          </div>

          <fieldset id="field-service" tabIndex={-1} className="mt-8 focus:outline-none">
            <legend className="text-[11px] tracking-[0.18em] text-bone/50 uppercase">Service Required</legend>
            <div className="mt-3 grid gap-0 sm:grid-cols-2" role="radiogroup" aria-label="Service Required">
              {inquiryServices.map((service) => {
                const selected = form.service === service
                return (
                  <label
                    key={service}
                    className={cn(
                      "flex cursor-pointer items-center justify-between border-b border-bone/15 py-3 pr-3 text-sm transition-colors focus-within:text-bone",
                      selected ? "text-bone" : "text-bone/50 hover:text-bone",
                    )}
                  >
                    <span>{service}</span>
                    <input
                      type="radio"
                      name="service"
                      value={service}
                      checked={selected}
                      onChange={() => set("service", service)}
                      className="sr-only"
                    />
                    <span className={cn("h-2.5 w-2.5", selected ? "bg-ember" : "border border-bone/30")} />
                  </label>
                )
              })}
            </div>
            {errors.service ? <p className="mt-2 text-sm text-bone">{errors.service}</p> : null}
          </fieldset>

          <div className="mt-6">
            <Field
              id="field-budget"
              label="Project Budget (Optional)"
              value={form.budget}
              placeholder="Optional"
              onChange={(value) => set("budget", value)}
            />
          </div>
          <div className="mt-6">
            <label htmlFor="field-details" className="text-[11px] tracking-[0.18em] text-bone/50 uppercase">
              Project Details
            </label>
            <textarea
              id="field-details"
              className="field mt-1"
              value={form.details}
              maxLength={800}
              onChange={(event) => set("details", event.target.value)}
            />
            {errors.details ? <p className="mt-2 text-sm text-bone">{errors.details}</p> : null}
          </div>

          <button
            type="submit"
            className="group mt-8 inline-flex w-full items-center justify-between bg-ember px-5 py-4 text-[12px] font-medium tracking-[0.18em] text-paper uppercase transition-colors hover:bg-ember-deep sm:w-auto sm:min-w-[320px]"
          >
            Send inquiry via WhatsApp
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>

          <p className="mt-4 min-h-6 text-sm leading-relaxed text-bone/75" role="status" aria-live="polite">
            {status}
          </p>

          {draft ? (
            <div className="mt-2 border border-bone/15 p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[11px] tracking-[0.16em] text-bone/50 uppercase">Inquiry draft</p>
                <button type="button" onClick={copy} className="text-[11px] tracking-[0.16em] text-ember uppercase">
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="mt-3 font-sans text-sm leading-relaxed whitespace-pre-wrap text-bone/80">{draft}</pre>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: string
  autoComplete?: string
  inputMode?: "tel" | "email" | "text"
  placeholder?: string
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-[11px] tracking-[0.18em] text-bone/50 uppercase">{label}</span>
      <input
        id={id}
        className="field"
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <span className="mt-2 block text-sm text-bone">{error}</span> : null}
    </label>
  )
}
