import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import lane from "@/assets/lane.jpg"
import { siteConfig } from "@/config/site"
import { whyPoints } from "@/data/services"
import { SectionLabel } from "@/components/ui"

const line = "Built on creativity. Driven by ideas."

export function Why() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.45"],
  })
  const words = line.split(" ")

  return (
    <section id="why" ref={ref} className="bg-paper text-ink" aria-labelledby="why-title">
      <div className="px-gutter py-20 sm:py-28">
        <SectionLabel index="05" label="Approach" />
        <h2 id="why-title" className="mt-6 max-w-6xl text-[clamp(2.6rem,6.5vw,6.2rem)] leading-[0.92] font-medium tracking-[-0.045em] uppercase">
          {words.map((word, index) => (
            <FillWord key={`${word}-${index}`} word={word} index={index} total={words.length} progress={scrollYProgress} />
          ))}
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <div className="sticky top-28 overflow-hidden">
              <motion.img
                src={lane}
                alt="A quiet Jaipur lane at night"
                className="h-[62vh] min-h-[420px] w-full object-cover lg:h-[74vh]"
                initial={{ clipPath: "inset(12% 0 12% 0)" }}
                whileInView={{ clipPath: "inset(0% 0 0% 0)" }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
              />
              <p className="mt-3 text-[11px] tracking-[0.18em] text-ink/45 uppercase">{siteConfig.region}</p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:row-start-1">
            <p className="font-serif text-[clamp(4.5rem,8vw,7.5rem)] leading-none tracking-[-0.04em] italic">
              {siteConfig.clients}
              <span className="text-ember">+</span>
            </p>
            <p className="mt-2 text-[12px] tracking-[0.22em] uppercase">Clients</p>
          </div>

          <ol className="lg:col-span-6">
            {whyPoints.map((point, index) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.55, delay: index * 0.04 }}
                className="group flex items-baseline gap-5 border-t border-ink/10 py-4 last:border-b"
              >
                <span className="w-8 text-[11px] tracking-[0.16em] text-ember">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[clamp(1.15rem,1.8vw,1.45rem)] transition-transform duration-300 group-hover:translate-x-1.5">
                  {point}
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function FillWord({
  word,
  index,
  total,
  progress,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const reduce = useReducedMotion()
  const start = index / total
  const end = Math.min(1, start + 1 / total)
  const color = useTransform(progress, [start, end], ["rgba(18,17,15,0.22)", "rgba(18,17,15,1)"])
  const punctuation = word.endsWith(".")
  const bare = punctuation ? word.slice(0, -1) : word

  if (reduce) {
    return (
      <span className="mr-[0.25em] inline-block">
        {bare}
        {punctuation ? <span className="text-ember">.</span> : null}
      </span>
    )
  }

  return (
    <motion.span style={{ color }} className="mr-[0.25em] inline-block">
      {bare}
      {punctuation ? <span className="text-ember">.</span> : null}
    </motion.span>
  )
}
