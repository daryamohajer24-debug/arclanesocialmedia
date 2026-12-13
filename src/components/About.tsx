import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, useInView } from "framer-motion"
import about from "@/assets/about.jpg"
import { siteConfig } from "@/config/site"
import { CountUp, Headline, SectionLabel } from "@/components/ui"

export function About() {
  const imageRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLDivElement>(null)
  const inView = useInView(countRef, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <section id="about" className="bg-paper text-ink">
      <div className="px-gutter pt-20 pb-8 sm:pt-28 lg:pt-32">
        <div className="flex items-center justify-between">
          <SectionLabel index="02" label="Studio" />
          <p className="hidden text-[11px] tracking-[0.2em] text-ink/45 uppercase sm:block">
            {siteConfig.region}
          </p>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Headline
              id="about-title"
              lines={["Not just an agency.", "A creative force."]}
              className="text-[clamp(3rem,7.2vw,6.6rem)] leading-[0.88]"
            />
            <div className="mt-8 max-w-xl lg:mt-10">
              <p className="font-serif text-[clamp(1.45rem,2.2vw,2rem)] leading-snug text-ink">
                At Arclane, we turn ideas into visual experiences.
              </p>
              <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-pretty text-ink/70">
                From capturing the perfect shot to building powerful digital identities, we help businesses create a
                presence that people remember.
              </p>
              <p className="mt-8 text-[11px] tracking-[0.2em] text-ink/55 uppercase">
                Founded by {siteConfig.founder}
                <span className="mx-2 text-ember">·</span>
                {siteConfig.region}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-16">
            <div ref={imageRef} className="relative h-[62vh] min-h-[420px] overflow-hidden bg-ink/10 lg:h-[78vh]">
              <motion.img
                src={about}
                alt="Studio table with a light meter, prints, and film"
                className="absolute inset-0 h-[118%] w-full object-cover"
                style={reduce ? undefined : { y }}
                initial={reduce ? false : { clipPath: "inset(10% 10% 10% 10%)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
              />
            </div>
            <p className="mt-3 text-[11px] tracking-[0.18em] text-ink/45 uppercase">Studio table — Jaipur</p>
          </div>
        </div>
      </div>

      <div ref={countRef} className="px-gutter border-t border-ink/10 py-10 sm:py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-sans text-[clamp(5.2rem,16vw,13rem)] leading-[0.8] font-medium tracking-[-0.07em]">
            <CountUp to={siteConfig.clients} start={inView} />
            <span className="text-ember">+</span>
          </p>
          <div className="pb-2 sm:pb-4 sm:text-right">
            <p className="text-[12px] tracking-[0.22em] uppercase">Clients and counting</p>
          </div>
        </div>
      </div>
    </section>
  )
}
