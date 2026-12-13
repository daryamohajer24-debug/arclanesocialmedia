import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import hero from "@/assets/hero.jpg"
import { siteConfig } from "@/config/site"
import { whatsappChatLink } from "@/lib/whatsapp"
import { Headline } from "@/components/ui"

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our Work" },
  { href: "#contact", label: "Contact" },
]

export function Footer() {
  const year = new Date().getFullYear()
  const whatsapp = whatsappChatLink()
  const [filled, setFilled] = useState(false)

  return (
    <footer className="bg-ink text-bone">
      <div className="px-gutter grid gap-12 border-t border-bone/10 pt-16 pb-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[13px] font-medium tracking-[0.28em]">{siteConfig.wordmark}</p>
          <p className="mt-4 text-sm text-bone/70">Social Media Agency.</p>
          <p className="mt-1 text-sm text-bone/70">{siteConfig.locationLine}</p>
          <p className="mt-4 text-sm">
            Founder: <span className="text-bone">{siteConfig.founder}</span>
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="text-[11px] tracking-[0.18em] text-bone/40 uppercase">Navigate</p>
          <ul className="mt-4 space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-bone/80 transition-colors hover:text-bone">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <Headline
            lines={["Making brands", "Matter."]}
            className="text-[clamp(2.4rem,4vw,3.6rem)] leading-[0.9] text-bone"
          />
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {siteConfig.instagramUrl ? (
              <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-ember">
                Instagram
              </a>
            ) : (
              <span className="text-bone/45" title="Add instagramUrl in src/config/site.ts">
                Instagram
              </span>
            )}
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noreferrer" className="hover:text-ember">
                WhatsApp
              </a>
            ) : (
              <a href="#contact" className="hover:text-ember">
                WhatsApp
              </a>
            )}
            {siteConfig.email ? (
              <a href={`mailto:${siteConfig.email}`} className="hover:text-ember">
                {siteConfig.email}
              </a>
            ) : (
              <span className="text-bone/45" title="Add email in src/config/site.ts">
                Email
              </span>
            )}
          </div>
          <JaipurTime />
        </div>
      </div>

      <div className="overflow-hidden px-2 pt-6">
        <motion.p
          className="text-center text-[17vw] leading-[0.78] font-medium tracking-[-0.07em] select-none"
          initial={{ y: "28%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setFilled(true)}
          onMouseLeave={() => setFilled(false)}
          style={
            filled
              ? {
                  backgroundImage: `url(${hero})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }
              : undefined
          }
        >
          ARCLANE
        </motion.p>
      </div>

      <div className="px-gutter flex flex-col gap-2 border-t border-bone/10 py-5 text-[11px] tracking-[0.14em] text-bone/45 uppercase sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Arclane. All rights reserved.</p>
        <p>{siteConfig.locationLine}</p>
      </div>
    </footer>
  )
}

function JaipurTime() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date())
    setTime(format())
    const id = window.setInterval(() => setTime(format()), 30000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <p className="mt-6 text-[11px] tracking-[0.18em] text-bone/45 uppercase">
      Jaipur {time || "—"}
    </p>
  )
}
