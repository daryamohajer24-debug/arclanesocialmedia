import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null
let ticker: ((time: number) => void) | null = null

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function initSmooth() {
  if (lenis || reducedMotion()) return

  lenis = new Lenis({
    duration: 1.08,
    smoothWheel: true,
    touchMultiplier: 1.05,
    wheelMultiplier: 0.92,
  })

  lenis.on("scroll", ScrollTrigger.update)

  ticker = (time: number) => {
    lenis?.raf(time * 1000)
  }
  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)
}

export function destroySmooth() {
  if (ticker) gsap.ticker.remove(ticker)
  ticker = null
  lenis?.destroy()
  lenis = null
}

export function stopSmooth() {
  lenis?.stop()
}

export function startSmooth() {
  lenis?.start()
}

export function scrollTo(target: string) {
  const el = document.querySelector(target)
  if (!el) return
  if (lenis && !reducedMotion()) {
    lenis.scrollTo(el as HTMLElement, { duration: 1.15, offset: 0 })
    return
  }
  el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" })
}

export function refreshScroll() {
  ScrollTrigger.refresh()
}

export function bindAnchorScrolls() {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    const anchor = (event.target as HTMLElement | null)?.closest?.("a[href^='#']") as HTMLAnchorElement | null
    if (!anchor) return
    const href = anchor.getAttribute("href")
    if (!href || href === "#") return
    if (!document.querySelector(href)) return
    event.preventDefault()
    scrollTo(href)
    history.pushState(null, "", href)
  }
  document.addEventListener("click", onClick)
  return () => document.removeEventListener("click", onClick)
}
