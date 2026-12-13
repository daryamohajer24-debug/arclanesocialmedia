import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import shoot from "@/assets/shoot.jpg"
import edit from "@/assets/edit.jpg"
import social from "@/assets/social.jpg"
import grain from "@/assets/grain.jpg"
import lens from "@/assets/lens.jpg"
import web from "@/assets/web.jpg"
import drape from "@/assets/drape.jpg"
import lane from "@/assets/lane.jpg"
import { services, type Service } from "@/data/services"
import type { WorkCategory } from "@/data/portfolio"
import { scrollTo } from "@/lib/smooth"
import { emberPeriod, SectionLabel, TextLink } from "@/components/ui"
import { cn } from "@/utils/cn"

export function Services({ onExplore }: { onExplore: (category: WorkCategory) => void }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-service-panel]"))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        const index = Number((visible.target as HTMLElement).dataset.index)
        if (!Number.isNaN(index)) setActive(index)
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.15, 0.4, 0.6] },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const jump = (id: string) => {
    scrollTo(`#${id}`)
  }

  return (
    <section id="services" className="bg-ink text-bone" aria-labelledby="services-title">
      <div className="lg:grid lg:grid-cols-[minmax(220px,280px)_1fr]">
        <aside className="sticky top-16 z-20 border-b border-bone/10 bg-ink/95 backdrop-blur-md lg:top-0 lg:z-10 lg:flex lg:h-screen lg:flex-col lg:border-r lg:border-b-0 lg:bg-ink lg:px-8 lg:py-28">
          <div className="px-gutter flex gap-5 overflow-x-auto py-3 lg:block lg:px-0 lg:py-0">
            <p id="services-title" className="hidden text-[11px] tracking-[0.22em] text-bone/50 uppercase lg:block">
              What we do
            </p>
            <div className="mt-0 flex gap-5 lg:mt-8 lg:flex-col lg:gap-3">
              {services.map((service, index) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => jump(`service-${service.id}`)}
                  className={cn(
                    "shrink-0 text-left text-[12px] tracking-[0.16em] uppercase transition-colors",
                    active === index ? "text-bone" : "text-bone/40 hover:text-bone/80",
                  )}
                >
                  <span className={cn("mr-2", active === index ? "text-ember" : "text-bone/35")}>{service.index}</span>
                  {service.name}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-auto hidden max-w-[14ch] font-serif text-[1.7rem] leading-tight text-bone/75 italic lg:block">
            Creative production. Jaipur.
          </p>
        </aside>

        <div>
          <Shoot service={services[0]} onExplore={onExplore} />
          <Edit service={services[1]} onExplore={onExplore} />
          <Social service={services[2]} onExplore={onExplore} />
          <Web service={services[3]} onExplore={onExplore} />
        </div>
      </div>
    </section>
  )
}

function PanelHead({ service }: { service: Service }) {
  return (
    <div>
      <SectionLabel index={`Service ${service.index}`} label={service.name} light />
      <h3 className="mt-5 uppercase">
        {service.lines.map((line, index) => (
          <span key={line} className="block overflow-hidden pb-[0.05em]">
            <motion.span
              className={cn(
                "block text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[0.92]",
                index === service.serifLine
                  ? "font-serif font-normal tracking-[-0.03em] italic"
                  : "font-sans font-medium tracking-[-0.045em]",
              )}
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.85, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              {emberPeriod(line)}
            </motion.span>
          </span>
        ))}
      </h3>
    </div>
  )
}

function Shoot({ service, onExplore }: { service: Service; onExplore: (category: WorkCategory) => void }) {
  return (
    <article
      id={`service-${service.id}`}
      data-service-panel
      data-index={0}
      className="grid min-h-[100svh] lg:grid-cols-12"
    >
      <div className="relative min-h-[52vh] overflow-hidden lg:col-span-7 lg:min-h-[100svh]">
        <motion.img
          src={shoot}
          alt="Terracotta silk in motion during a campaign shoot"
          className="h-full w-full object-cover"
          initial={{ clipPath: "inset(8% 8% 8% 8%)", scale: 1.08 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        />
        <span className="pointer-events-none absolute bottom-5 left-5 text-[11px] tracking-[0.2em] text-bone uppercase">
          01 / Production
        </span>
      </div>
      <div className="flex flex-col justify-center px-8 py-14 lg:col-span-5 lg:px-12 xl:px-16">
        <PanelHead service={service} />
        <p className="mt-6 max-w-[36ch] text-[15px] leading-relaxed text-pretty text-bone/70">{service.description}</p>
        <div className="mt-8">
          <TextLink
            href="#work"
            light
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              onExplore(service.category)
            }}
          >
            View shoot work
          </TextLink>
        </div>
      </div>
    </article>
  )
}

function Edit({ service, onExplore }: { service: Service; onExplore: (category: WorkCategory) => void }) {
  const reduce = useReducedMotion()
  const heights = [42, 70, 36, 88, 54, 76, 48, 92, 40, 66, 58, 84, 46, 72, 38, 80]
  return (
    <article
      id={`service-${service.id}`}
      data-service-panel
      data-index={1}
      className="relative grid min-h-[100svh] border-t border-bone/10 lg:grid-cols-12"
    >
      <p className="pointer-events-none absolute top-8 right-6 font-serif text-[18vw] leading-none text-bone/[0.05] italic select-none lg:top-16">
        02
      </p>
      <div className="relative z-10 flex flex-col justify-center px-8 py-16 lg:col-span-5 lg:px-12 xl:px-16">
        <PanelHead service={service} />
        <p className="mt-6 max-w-[36ch] text-[15px] leading-relaxed text-pretty text-bone/70">{service.description}</p>
        <ul className="mt-8 space-y-2 text-[12px] tracking-[0.16em] text-bone/55 uppercase">
          {["Reels", "Grade", "Motion", "Story"].map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span className="h-px w-6 bg-ember" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <TextLink
            href="#work"
            light
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              onExplore(service.category)
            }}
          >
            View editing work
          </TextLink>
        </div>
      </div>
      <div className="relative min-h-[48vh] overflow-hidden lg:col-span-7 lg:min-h-full">
        <img src={edit} alt="Color grading suite with a control surface" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent px-5 pt-16 pb-5">
          <div className="flex h-16 items-end gap-1">
            {heights.map((height, index) => (
              <span
                key={index}
                className={cn("seq-bar flex-1 bg-bone", reduce && "opacity-70")}
                style={{ height: `${height}%`, animationDelay: `${index * 0.08}s` }}
              />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[10px] tracking-[0.18em] text-bone/70 uppercase">
            <span>Sequence</span>
            <span className="text-ember">Playhead</span>
            <span>Grade</span>
          </div>
        </div>
      </div>
    </article>
  )
}

function Social({ service, onExplore }: { service: Service; onExplore: (category: WorkCategory) => void }) {
  return (
    <article
      id={`service-${service.id}`}
      data-service-panel
      data-index={2}
      className="relative min-h-[100svh] overflow-hidden border-t border-bone/10"
    >
      <img
        src={social}
        alt="Content shoot table with camera, fabric, and prints"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/35" />
      <motion.img
        src={lens}
        alt=""
        className="absolute top-[14%] right-[8%] hidden w-[26%] border-[10px] border-paper object-cover shadow-2xl lg:block"
        style={{ aspectRatio: "4/5" }}
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, delay: 0.1 }}
      />
      <motion.img
        src={grain}
        alt=""
        className="absolute right-[22%] bottom-[22%] hidden w-[18%] border-[8px] border-paper object-cover shadow-xl lg:block"
        style={{ aspectRatio: "1/1" }}
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, delay: 0.22 }}
      />
      <div className="px-gutter relative z-10 flex min-h-[100svh] items-end py-12 lg:py-16">
        <div className="max-w-xl bg-paper p-6 text-ink sm:p-8 lg:p-10">
          <SectionLabel index={`Service ${service.index}`} label={service.name} />
          <h3 className="mt-4 font-serif text-[clamp(2.1rem,4vw,3.6rem)] leading-[0.95] tracking-[-0.03em] uppercase italic">
            {emberPeriod(service.lines[0])}
          </h3>
          <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-pretty text-ink/70">{service.description}</p>
          <div className="mt-6">
            <TextLink
              href="#work"
              onClick={(event) => {
                event.preventDefault()
                event.stopPropagation()
                onExplore(service.category)
              }}
            >
              View social work
            </TextLink>
          </div>
        </div>
      </div>
    </article>
  )
}

function Web({ service, onExplore }: { service: Service; onExplore: (category: WorkCategory) => void }) {
  const [spread, setSpread] = useState(false)
  const frames = [
    { src: web, alt: "Sunlit stone interior with a grid of light", label: "01", x: 0 },
    { src: drape, alt: "A carved chair and ivory drape in a haveli", label: "02", x: 28 },
    { src: lane, alt: "A quiet Jaipur lane at night", label: "03", x: 56 },
  ]
  return (
    <article
      id={`service-${service.id}`}
      data-service-panel
      data-index={3}
      className="min-h-[100svh] border-t border-bone/10 bg-paper text-ink"
    >
      <div className="px-gutter py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index={`Service ${service.index}`} label={service.name} />
            <h3 className="mt-5 uppercase">
              {service.lines.map((line, index) => (
                <span
                  key={line}
                  className={cn(
                    "block text-[clamp(2.3rem,5vw,4.6rem)] leading-[0.9]",
                    index === service.serifLine
                      ? "font-serif font-normal tracking-[-0.03em] italic"
                      : "font-sans font-medium tracking-[-0.045em]",
                  )}
                >
                  {emberPeriod(line)}
                </span>
              ))}
            </h3>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-16">
            <p className="text-[15px] leading-relaxed text-pretty text-ink/70">{service.description}</p>
            <div className="mt-6">
              <TextLink
                href="#work"
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  onExplore(service.category)
                }}
              >
                View website work
              </TextLink>
            </div>
          </div>
        </div>

        <div
          className="relative mt-12 h-[58vh] min-h-[380px] overflow-hidden"
          onMouseEnter={() => setSpread(true)}
          onMouseLeave={() => setSpread(false)}
        >
          {frames.map((frame, index) => (
            <motion.figure
              key={frame.label}
              className="absolute top-0 h-[88%] w-[62%] overflow-hidden bg-ink shadow-[0_24px_50px_rgba(18,17,15,0.18)] sm:w-[48%]"
              style={{ left: `${frame.x * 0.55}%`, zIndex: index + 1 }}
              animate={{ x: spread ? index * 28 : 0, y: spread ? index * -8 : index * 12 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={frame.src} alt={frame.alt} className="h-full w-full object-cover" />
              <figcaption className="absolute top-3 left-3 bg-paper px-2 py-1 text-[10px] tracking-[0.16em] text-ink uppercase">
                {frame.label}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </article>
  )
}
