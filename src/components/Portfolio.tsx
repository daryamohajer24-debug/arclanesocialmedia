import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Play } from "lucide-react"
import {
  getProjects,
  portfolioFilters,
  projects,
  type PortfolioFilter,
  type Project,
} from "@/data/portfolio"
import { Headline, SectionLabel } from "@/components/ui"
import { VideoModal } from "@/components/VideoModal"
import { cn } from "@/utils/cn"

gsap.registerPlugin(ScrollTrigger)

const statureClass = {
  tall: "lg:h-[90%]",
  mid: "lg:h-[74%]",
  low: "lg:h-[58%]",
}

export function Portfolio({
  filter,
  onFilter,
}: {
  filter: PortfolioFilter
  onFilter: (filter: PortfolioFilter) => void
}) {
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [pin, setPin] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches,
  )
  const [active, setActive] = useState<Project | null>(null)
  const items = getProjects(filter)

  useEffect(() => {
    const query = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    const media = window.matchMedia(query)
    const sync = () => setPin(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    if (!pin) return
    const pinEl = pinRef.current
    const track = trackRef.current
    if (!pinEl || !track) return

    const ctx = gsap.context(() => {
      gsap.set(track, { x: 0 })
      gsap.to(track, {
        x: () => -Math.max(0, track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          start: "top 72px",
          end: () => `+=${Math.max(0, track.scrollWidth - window.innerWidth)}`,
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`
          },
        },
      })
    }, pinEl)

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 80)
    return () => {
      window.clearTimeout(refresh)
      ctx.revert()
    }
  }, [pin, filter, items.length])

  useEffect(() => {
    if (!active) return
    document.querySelectorAll<HTMLVideoElement>("[data-preview]").forEach((video) => video.pause())
  }, [active])

  return (
    <section id="work" className="relative z-10 bg-[#0c0b0a] text-bone" aria-labelledby="work-title">
      <header className="px-gutter pt-24 pb-8 sm:pt-28 lg:pb-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <SectionLabel index="04" label="Reel" light />
            <Headline
              id="work-title"
              lines={["Selected work.", "Real impact."]}
              className="mt-4 text-[clamp(2.8rem,6.4vw,5.8rem)] leading-[0.88] text-bone"
            />
          </div>
          <p className="pb-2 text-[11px] tracking-[0.2em] text-bone/45 uppercase">
            {String(items.length).padStart(2, "0")}
          </p>
        </div>
      </header>

      <div ref={pinRef} className={cn("bg-[#0c0b0a]", pin && "lg:h-[calc(100svh-72px)]")}>
        <div className={cn(pin && "flex h-full flex-col overflow-hidden")}>
          <div className="px-gutter shrink-0 pt-2 pb-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3" role="tablist" aria-label="Filter work">
              {portfolioFilters.map((item) => {
                const selected = item === filter
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onFilter(item)}
                    className={cn(
                      "border-b pb-1 text-[11px] tracking-[0.18em] uppercase transition-colors",
                      selected ? "border-ember text-bone" : "border-transparent text-bone/40 hover:text-bone",
                    )}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
            <p className="mt-3 text-[10px] tracking-[0.18em] text-bone/40 uppercase">
              <span className="lg:hidden">Tap to play</span>
              <span className="hidden lg:inline">{pin ? "Scroll to move · click to play" : "Click to play"}</span>
            </p>
          </div>

          <div className={cn("relative", pin && "min-h-0 flex-1")}>
            {items.length === 0 ? (
              <p className="px-gutter pb-20 text-bone/60">Work in this category will be added here.</p>
            ) : (
              <div
                ref={trackRef}
                className={cn(
                  "px-gutter gap-5 pb-14",
                  pin
                    ? "absolute inset-y-0 left-0 flex h-full w-max items-end pr-[12vw]"
                    : "grid grid-cols-1 sm:grid-cols-2",
                )}
              >
                {items.map((project) => (
                  <WorkCard key={project.id} project={project} pin={pin} onOpen={setActive} />
                ))}
              </div>
            )}
          </div>

          {pin && (
            <div className="px-gutter shrink-0 pt-2 pb-5">
              <div className="h-px w-full bg-bone/15">
                <div ref={barRef} className="h-full origin-left bg-ember" style={{ transform: "scaleX(0)" }} />
              </div>
            </div>
          )}
        </div>
      </div>

      {active && <VideoModal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}

function WorkCard({
  project,
  pin,
  onOpen,
}: {
  project: Project
  pin: boolean
  onOpen: (project: Project) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [armed, setArmed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const number = String(projects.findIndex((item) => item.id === project.id) + 1).padStart(2, "0")

  const enter = () => {
    if (window.matchMedia("(pointer: fine)").matches) setArmed(true)
  }

  useEffect(() => {
    if (!armed || failed) return
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }, [armed, failed])

  const leave = () => {
    const video = videoRef.current
    if (!video) return
    video.pause()
    video.currentTime = 0
    setPlaying(false)
  }

  return (
    <button
      type="button"
      data-cursor="play"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onClick={() => onOpen(project)}
      className={cn(
        "group relative overflow-hidden bg-ink-2 text-left",
        project.aspect === "portrait" ? "aspect-[9/16] max-h-[72vh] lg:max-h-none" : "aspect-video",
        !pin && project.aspect === "landscape" && "sm:col-span-2",
        pin && "w-auto shrink-0",
        pin && statureClass[project.stature],
      )}
    >
      <img
        src={project.poster}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ objectPosition: project.focus ?? "center" }}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]",
          playing ? "opacity-0" : "opacity-100",
        )}
      />
      {armed && !failed && (
        <video
          ref={videoRef}
          data-preview
          src={project.video}
          poster={project.poster}
          muted
          loop
          playsInline
          preload="metadata"
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
            playing ? "opacity-100" : "opacity-0",
          )}
          onPlaying={() => setPlaying(true)}
          onError={() => {
            setFailed(true)
            setPlaying(false)
          }}
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-80" />
      <span className="absolute top-3 left-3 text-[10px] tracking-[0.18em] text-bone/80">{number}</span>
      <span className="absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center border border-bone/70 text-bone opacity-100 transition lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
        <Play className="h-4 w-4 fill-current" />
      </span>
      <span className="absolute inset-x-0 bottom-0 p-4">
        <span className="block text-[10px] tracking-[0.18em] text-ember uppercase">{project.category}</span>
        <span className="mt-1 block text-lg leading-tight">{project.title}</span>
        {project.client ? <span className="mt-1 block text-sm text-bone/70">{project.client}</span> : null}
      </span>
    </button>
  )
}
