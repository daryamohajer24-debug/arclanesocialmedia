import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring, type Variants } from "framer-motion"
import { cn } from "@/utils/cn"

export const ease = [0.16, 1, 0.3, 1] as const

export function Mark({ className, draw = false }: { className?: string; draw?: boolean }) {
  const reduce = useReducedMotion()
  const animate = draw && !reduce
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <motion.path
        d="M5 15.2C8.4 8 23.6 8 27 15.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
        initial={animate ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.path
        d="M6.5 22.2h19"
        fill="none"
        stroke="#D43712"
        strokeWidth="1.7"
        strokeLinecap="square"
        initial={animate ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay: 0.28, ease: [0.76, 0, 0.24, 1] }}
      />
    </svg>
  )
}

export function emberPeriod(line: string) {
  if (!line.endsWith(".")) return line
  return (
    <>
      {line.slice(0, -1)}
      <span className="text-ember">.</span>
    </>
  )
}

export function SectionLabel({
  index,
  label,
  light = false,
}: {
  index: string
  label: string
  light?: boolean
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]",
        light ? "text-bone/60" : "text-ink/55",
      )}
    >
      <span className="text-ember">{index}</span>
      <span className={cn("h-px w-8", light ? "bg-bone/30" : "bg-ink/20")} />
      <span>{label}</span>
    </p>
  )
}

export function Headline({
  lines,
  className,
  serifLine = 1,
  as: Tag = "h2",
  id,
  immediate = false,
}: {
  lines: string[]
  className?: string
  serifLine?: number
  as?: "h1" | "h2" | "h3"
  id?: string
  immediate?: boolean
}) {
  const reduce = useReducedMotion()
  return (
    <Tag id={id} className={cn("uppercase", className)}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={cn(
              "block",
              i === serifLine
                ? "font-serif italic font-normal tracking-[-0.03em]"
                : "font-sans font-medium tracking-[-0.045em]",
            )}
            initial={reduce ? false : { y: "112%" }}
            {...(immediate
              ? { animate: { y: "0%" } }
              : { whileInView: { y: "0%" }, viewport: { once: true, amount: 0.7 } })}
            transition={{ duration: 0.95, delay: i * 0.08, ease }}
          >
            {emberPeriod(line)}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function Magnetic({
  children,
  className,
  strength = 0.28,
}: {
  children: ReactNode
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 240, damping: 18, mass: 0.28 })
  const springY = useSpring(y, { stiffness: 240, damping: 18, mass: 0.28 })
  const reduce = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={reduce ? undefined : { x: springX, y: springY }}
      onMouseMove={(event) => {
        if (reduce || !ref.current) return
        const rect = ref.current.getBoundingClientRect()
        x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
        y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

const buttonVariants = {
  ember: "bg-ember text-paper hover:bg-ember-deep",
  line: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  ghost: "border border-bone/40 bg-ink/25 text-bone backdrop-blur-md hover:bg-bone hover:text-ink",
} as const

export function Button({
  href,
  onClick,
  children,
  variant = "ember",
  type = "button",
  className,
}: {
  href?: string
  onClick?: () => void
  children: ReactNode
  variant?: keyof typeof buttonVariants
  type?: "button" | "submit"
  className?: string
}) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300",
    buttonVariants[variant],
    className,
  )
  const inner = (
    <>
      <span>{children}</span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </>
  )
  return (
    <Magnetic>
      {href ? (
        <a href={href} className={classes} data-cursor="">
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={classes}>
          {inner}
        </button>
      )}
    </Magnetic>
  )
}

export function TextLink({
  href,
  onClick,
  children,
  light = false,
}: {
  href: string
  onClick?: (event: ReactMouseEvent<HTMLAnchorElement>) => void
  children: ReactNode
  light?: boolean
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em]",
        light ? "text-bone" : "text-ink",
      )}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ember transition-transform duration-300 group-hover:scale-x-100" />
      </span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  )
}

export function CountUp({ to, start }: { to: number; start: boolean }) {
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!start) return
    if (reduce) {
      setValue(to)
      return
    }
    let frame = 0
    const began = performance.now()
    const duration = 1400
    const tick = (now: number) => {
      const progress = Math.min(1, (now - began) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * to))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, to, reduce])

  return <>{value}</>
}

export function Marquee() {
  const words = ["Shoot", "Edit", "Social Media", "Websites", "Jaipur"]
  const group = (key: string) => (
    <span className="flex shrink-0 items-center" key={key}>
      {words.map((word) => (
        <span key={`${key}-${word}`} className="flex items-center">
          <span className="px-5">{word}</span>
          <span className="text-paper/55">/</span>
        </span>
      ))}
    </span>
  )
  return (
    <div className="overflow-hidden bg-ember text-paper" aria-hidden="true">
      <div className="marquee-track flex w-max py-3.5 text-[11px] font-medium uppercase tracking-[0.28em]">
        {group("a")}
        {group("b")}
      </div>
    </div>
  )
}

export function CropMarks({ className }: { className?: string }) {
  const corner = "absolute h-3.5 w-3.5 border-bone/55"
  return (
    <div className={cn("pointer-events-none absolute inset-4 sm:inset-6", className)} aria-hidden>
      <span className={cn(corner, "top-0 left-0 border-t border-l")} />
      <span className={cn(corner, "top-0 right-0 border-t border-r")} />
      <span className={cn(corner, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(corner, "right-0 bottom-0 border-r border-b")} />
    </div>
  )
}

export const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}
