import { useEffect, useState } from "react"
import { Cursor } from "@/components/Cursor"
import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Marquee } from "@/components/ui"
import { About } from "@/components/About"
import { Services } from "@/components/Services"
import { Portfolio } from "@/components/Portfolio"
import { Why } from "@/components/Why"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"
import { ScrollProgress } from "@/components/ScrollProgress"
import type { PortfolioFilter, WorkCategory } from "@/data/portfolio"
import { bindAnchorScrolls, initSmooth, destroySmooth, refreshScroll, scrollTo } from "@/lib/smooth"

const sections = ["home", "about", "services", "work", "why", "contact"]

function SmoothScroll() {
  useEffect(() => {
    initSmooth()
    const unbind = bindAnchorScrolls()
    const hash = window.location.hash
    if (hash && document.querySelector(hash)) {
      window.setTimeout(() => scrollTo(hash), 80)
    }
    document.fonts?.ready.then(() => refreshScroll())
    const refresh = window.setTimeout(() => refreshScroll(), 400)
    return () => {
      window.clearTimeout(refresh)
      unbind()
      destroySmooth()
    }
  }, [])
  return null
}

export default function App() {
  const [filter, setFilter] = useState<PortfolioFilter>("All Work")
  const [active, setActive] = useState("home")

  useEffect(() => {
    const nodes = sections
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.05, 0.2, 0.45] },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const onExplore = (category: WorkCategory) => {
    setFilter(category)
    window.setTimeout(() => {
      refreshScroll()
      scrollTo("#work")
    }, 80)
  }

  return (
    <div className="bg-ink text-bone">
      <a href="#home" className="skip-link">
        Skip to content
      </a>
      <SmoothScroll />
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <Cursor />
      <Nav active={active} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services onExplore={onExplore} />
        <Portfolio filter={filter} onFilter={setFilter} />
        <Why />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
