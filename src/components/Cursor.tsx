import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useReducedMotion } from "framer-motion"

type Mode = "default" | "link" | "play" | "hide"

export function Cursor() {
  const reduce = useReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const [mode, setMode] = useState<Mode>("default")
  const [visible, setVisible] = useState(false)
  const modeRef = useRef<Mode>("default")
  const visibleRef = useRef(false)

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches
    if (!finePointer || reduce) return

    const apply = (next: Mode) => {
      if (modeRef.current !== next) {
        modeRef.current = next
        setMode(next)
      }
    }

    const move = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      if (!visibleRef.current) {
        visibleRef.current = true
        setVisible(true)
        document.documentElement.classList.add("has-cursor")
      }
      const target = event.target as HTMLElement | null
      if (!target) return
      if (target.closest("input, textarea, .scrubber")) {
        apply("hide")
        return
      }
      const marked = target.closest("[data-cursor]") as HTMLElement | null
      if (marked?.dataset.cursor === "play") {
        apply("play")
        return
      }
      if (marked || target.closest("a, button")) {
        apply("link")
        return
      }
      apply("default")
    }

    const leave = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        visibleRef.current = false
        setVisible(false)
      }
    }

    window.addEventListener("mousemove", move)
    window.addEventListener("mouseout", leave)
    return () => {
      document.documentElement.classList.remove("has-cursor")
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mouseout", leave)
    }
  }, [reduce, x, y])

  if (reduce || !visible || mode === "hide") return null

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[90]"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
    >
      {mode === "play" ? (
        <div className="grid h-16 w-16 place-items-center rounded-full bg-ember text-[10px] font-medium tracking-[0.18em] text-paper">
          PLAY
        </div>
      ) : (
        <div
          className={
            mode === "link"
              ? "h-10 w-10 rounded-full border border-bone mix-blend-difference"
              : "h-2.5 w-2.5 rounded-full bg-bone mix-blend-difference"
          }
        />
      )}
    </motion.div>
  )
}
