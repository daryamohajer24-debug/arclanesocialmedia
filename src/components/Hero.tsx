import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import hero from "@/assets/hero.jpg"
import { Button, CropMarks, ease } from "@/components/ui"

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.25])

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-ink text-bone">
      <motion.div className="absolute inset-x-0 -top-[14%] h-[132%]" style={reduce ? undefined : { y }}>
        <img
          src={hero}
          alt="Cinema camera on a dolly in a Jaipur courtyard at golden hour"
          className="h-full w-full object-cover object-[62%_center]"
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/55" />
      <CropMarks />

      <motion.div
        className="px-gutter relative z-10 flex min-h-[100svh] flex-col justify-end pb-8 sm:pb-10"
        style={reduce ? undefined : { y: contentY, opacity: fade }}
      >
        <div className="mb-auto flex items-start justify-between pt-24 text-[10px] tracking-[0.22em] text-bone/70 uppercase sm:pt-28">
          <span>01 — Intro</span>
          <span className="hidden sm:inline">Jaipur, India</span>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <motion.p
              className="mb-5 text-[11px] tracking-[0.22em] text-bone/75 uppercase"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
            >
              Arclane — Creative Social Media Agency
            </motion.p>
            <h1 className="uppercase">
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  className="block font-sans text-[clamp(2.7rem,8.5vw,8.4rem)] leading-[0.86] font-medium tracking-[-0.05em]"
                  initial={reduce ? false : { y: "112%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.16, ease }}
                >
                  We make brands
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="mt-1 block font-serif text-[clamp(1.85rem,5.5vw,5.5rem)] leading-[0.9] font-normal tracking-[-0.03em] italic sm:whitespace-nowrap"
                  initial={reduce ? false : { y: "112%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.28, ease }}
                >
                  Impossible to ignore
                  <span className="text-ember">.</span>
                </motion.span>
              </span>
            </h1>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-4 lg:pb-2">
            <motion.p
              className="max-w-[34ch] text-[15px] leading-relaxed text-pretty text-bone/75"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease }}
            >
              Creative production, digital storytelling, and social media experiences built to make brands stand out.
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-3"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.52, ease }}
            >
              <Button href="#work" variant="ghost">
                Explore our work
              </Button>
              <Button href="#contact">Start a project</Button>
            </motion.div>
          </div>
        </div>

        <div className="mt-8 hidden items-center justify-between text-[10px] tracking-[0.22em] text-bone/55 uppercase sm:flex">
          <span>Arclane — Jaipur</span>
          <span className="flex items-center gap-3">
            Scroll
            <span className="relative h-10 w-px bg-bone/25">
              <motion.span
                className="absolute top-0 left-0 w-px bg-ember"
                animate={reduce ? undefined : { height: ["0%", "100%", "0%"], top: ["0%", "0%", "100%"] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </span>
        </div>
      </motion.div>
    </section>
  )
}
