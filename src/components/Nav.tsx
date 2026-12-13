import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { siteConfig } from "@/config/site"
import { scrollTo, startSmooth, stopSmooth } from "@/lib/smooth"
import { cn } from "@/utils/cn"
import { Mark } from "@/components/ui"

const links = [
  { href: "#home", id: "home", label: "Home" },
  { href: "#about", id: "about", label: "About" },
  { href: "#services", id: "services", label: "Services" },
  { href: "#work", id: "work", label: "Our Work" },
  { href: "#contact", id: "contact", label: "Contact" },
]

export function Nav({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [showTalk, setShowTalk] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)
      const contact = document.getElementById("contact")
      const top = contact?.getBoundingClientRect().top ?? 9999
      setShowTalk(window.scrollY > window.innerHeight * 0.75 && top > window.innerHeight * 0.55)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    stopSmooth()
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = previous
      startSmooth()
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    window.setTimeout(() => scrollTo(href), 70)
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || open ? "liquid" : "bg-transparent",
        )}
      >
        <div className="px-gutter flex h-16 items-center justify-between sm:h-[4.5rem]">
          <a href="#home" className="flex items-center gap-2.5 text-bone" aria-label="Arclane, home">
            <Mark draw className="h-6 w-6" />
            <span className="text-[13px] font-medium tracking-[0.28em]">{siteConfig.wordmark}</span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {links.map((link) => {
              const on = active === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "relative py-1 text-[11px] uppercase tracking-[0.18em] transition-colors",
                    on ? "text-bone" : "text-bone/55 hover:text-bone",
                  )}
                >
                  {link.label}
                  {on && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 h-px w-full bg-ember"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden bg-ember px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] text-paper uppercase transition-colors hover:bg-ember-deep lg:inline-flex"
            >
              Let's talk →
            </a>
            <a
              href="#contact"
              className="grid h-10 w-10 place-items-center bg-ember text-paper lg:hidden"
              aria-label="Let's talk"
            >
              <span aria-hidden>→</span>
            </a>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center text-bone lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-ink text-bone"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <nav className="px-gutter flex h-full flex-col justify-end pb-12 pt-28" aria-label="Mobile">
              {links.map((link, index) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.12 + index * 0.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => go(link.href)}
                  className="flex items-baseline gap-4 border-b border-bone/10 py-3 text-left"
                >
                  <span className="text-[11px] tracking-[0.18em] text-ember">0{index + 1}</span>
                  <span className="font-serif text-[clamp(2.6rem,10vw,4.6rem)] leading-none italic">
                    {link.label}
                  </span>
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => go("#contact")}
                className="mt-8 self-start bg-ember px-5 py-3 text-[11px] tracking-[0.2em] text-paper uppercase"
              >
                Let's talk →
              </button>
              <p className="mt-8 text-[11px] tracking-[0.18em] text-bone/45 uppercase">
                {siteConfig.city}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href="#contact"
        className={cn(
          "liquid-panel fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 px-4 py-3 text-[11px] tracking-[0.18em] text-bone uppercase transition-all duration-300 lg:hidden",
          showTalk && !open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        Let's talk →
      </a>
    </>
  )
}
