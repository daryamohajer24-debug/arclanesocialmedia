import { siteConfig } from "@/config/site"

export interface InquiryInput {
  name: string
  business: string
  whatsapp: string
  email: string
  service: string
  budget: string
  details: string
}

/** Official prefilled message. Keep this format stable. */
export function buildInquiryMessage(input: InquiryInput): string {
  const budget = input.budget.trim() || "Not specified"
  return [
    "Hello Arclane Team!",
    "",
    "I would like to discuss a project.",
    "",
    `Name: ${input.name.trim()}`,
    `Business: ${input.business.trim()}`,
    `WhatsApp: ${input.whatsapp.trim()}`,
    `Email: ${input.email.trim()}`,
    `Service: ${input.service}`,
    `Budget: ${budget}`,
    `Project Details: ${input.details.trim()}`,
    "",
    "Looking forward to working with you!",
  ].join("\n")
}

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "")
}

/** wa.me link with the full inquiry encoded. Null until a number is configured. */
export function buildWhatsAppUrl(message: string): string | null {
  const number = digitsOnly(siteConfig.whatsappNumber)
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

/** Bare chat link for the footer. Null until a number is configured. */
export function whatsappChatLink(): string | null {
  const number = digitsOnly(siteConfig.whatsappNumber)
  if (!number) return null
  return `https://wa.me/${number}`
}

export function openWhatsApp(url: string): boolean {
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  if (mobile) {
    window.location.href = url
    return true
  }
  const opened = window.open(url, "_blank", "noopener,noreferrer")
  return Boolean(opened)
}
