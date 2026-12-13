import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react"
import type { Project } from "@/data/portfolio"
import { startSmooth, stopSmooth } from "@/lib/smooth"

function formatTime(value: number) {
  if (!Number.isFinite(value) || value < 0) return "0:00"
  const minutes = Math.floor(value / 60)
  const seconds = Math.floor(value % 60)
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
}

export function VideoModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [waiting, setWaiting] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    stopSmooth()
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    const root = dialogRef.current
    const previouslyFocused = document.activeElement as HTMLElement | null
    root?.querySelector<HTMLElement>("[data-close]")?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current()
      const target = event.target as HTMLElement | null
      const typing = target?.closest("input, textarea, button")
      if ((event.key === "k" || event.key === " ") && !typing) {
        event.preventDefault()
        const video = videoRef.current
        if (!video) return
        if (video.paused) video.play().catch(() => setPlaying(false))
        else video.pause()
      }
      if (event.key === "m") setMuted((value) => !value)
      if (event.key !== "Tab" || !root) return
      const nodes = Array.from(root.querySelectorAll<HTMLElement>("button, input, [href]"))
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = previous
      startSmooth()
      previouslyFocused?.focus()
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || failed) return
    video.muted = false
    setMuted(false)
    const play = video.play()
    if (play) {
      play
        .then(() => setPlaying(true))
        .catch(() => {
          video.muted = true
          setMuted(true)
          video.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
        })
    }
  }, [failed, project.id])

  useEffect(() => {
    const video = videoRef.current
    if (video) video.muted = muted
  }, [muted])

  const toggle = () => {
    const video = videoRef.current
    if (!video || failed) return
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} video`}
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-ink/88 p-4 sm:p-8"
      data-lenis-prevent
      onClick={onClose}
    >
      <button
        type="button"
        data-close
        onClick={onClose}
        className="absolute top-4 right-4 z-20 grid h-11 w-11 place-items-center border border-bone/20 text-bone"
        aria-label="Close"
      >
        <X className="h-4 w-4" />
      </button>

      <div
        className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-4 lg:flex-row lg:items-end lg:gap-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="w-full max-w-[18rem] self-start text-bone lg:mb-8 lg:w-56">
          <p className="text-[11px] tracking-[0.2em] text-ember uppercase">{project.category}</p>
          <h3 className="mt-2 font-serif text-4xl leading-none italic">{project.title}</h3>
          {project.client ? <p className="mt-3 text-sm text-bone/70">{project.client}</p> : null}
          {project.description ? (
            <p className="mt-4 text-sm leading-relaxed text-bone/65">{project.description}</p>
          ) : null}
        </div>

        <div className="relative w-full max-w-[420px] lg:max-w-none lg:flex-1">
          <div
            className={
              project.aspect === "portrait"
                ? "relative mx-auto aspect-[9/16] h-[min(58vh,820px)] w-auto max-w-full bg-black sm:h-[min(74vh,820px)]"
                : "relative aspect-video w-full max-h-[70vh] bg-black"
            }
          >
            <img
              src={project.poster}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            {!failed && (
              <video
                ref={videoRef}
                src={project.video}
                poster={project.poster}
                playsInline
                loop
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover"
                onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
                onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
                onWaiting={() => setWaiting(true)}
                onPlaying={() => {
                  setWaiting(false)
                  setPlaying(true)
                }}
                onPause={() => setPlaying(false)}
                onError={() => {
                  setFailed(true)
                  setWaiting(false)
                }}
              />
            )}
            {waiting && !failed && (
              <div className="absolute inset-0 grid place-items-center">
                <span className="h-8 w-8 animate-spin border border-bone/30 border-t-ember" />
              </div>
            )}
            {failed && (
              <div className="absolute inset-x-4 bottom-16 bg-ink/80 px-4 py-3 text-sm leading-relaxed text-bone">
                This reel will play once the file is added at{" "}
                <span className="text-ember">{project.video}</span>
              </div>
            )}
          </div>

          <div className="liquid-panel mt-3 flex items-center gap-3 px-3 py-2.5 text-bone">
            <button
              type="button"
              onClick={toggle}
              className="grid h-11 w-11 place-items-center"
              aria-label={playing ? "Pause" : "Play"}
              disabled={failed}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
            </button>
            <span className="w-10 text-[11px] tabular-nums tracking-wide">{formatTime(time)}</span>
            <input
              className="scrubber"
              type="range"
              min={0}
              max={duration || 0}
              step={0.01}
              value={Math.min(time, duration || 0)}
              aria-label="Seek"
              disabled={failed || !duration}
              onChange={(event) => {
                const next = Number(event.target.value)
                const video = videoRef.current
                if (!video) return
                video.currentTime = next
                setTime(next)
              }}
            />
            <span className="w-10 text-right text-[11px] tabular-nums tracking-wide">{formatTime(duration)}</span>
            <button
              type="button"
              onClick={() => setMuted((value) => !value)}
              className="grid h-11 w-11 place-items-center"
              aria-label={muted ? "Unmute" : "Mute"}
              disabled={failed}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
