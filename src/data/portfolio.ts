/**
 * ARCLANE PORTFOLIO
 * ---------------------------------
 * This is the only file you need to edit to add work.
 *
 * 1. Drop the video into public/videos/
 *    Example: public/videos/project-09.mp4
 * 2. Copy a project object below and point `video` at "/videos/project-09.mp4"
 * 3. Set `poster` to an imported image, or a public path such as "/posters/project-09.jpg"
 * 4. Fill title, client, category, and an optional description with the real project.
 *
 * Categories must be one of:
 *   "Shoot" | "Editing" | "Social Media" | "Website Development"
 *
 * aspect:   "portrait" for reels (9:16) or "landscape" (16:9)
 * stature:  "tall" | "mid" | "low" — height inside the desktop film strip
 * focus:    CSS object-position, e.g. "center" or "50% 30%"
 *
 * Leave client as "" until the real client name is ready.
 * Do not invent results, metrics, or testimonials.
 *
 * The files currently in public/videos are temporary motion studies made from
 * the poster stills so playback can be tested. Replace each mp4 with the real reel.
 */
import shoot from "@/assets/shoot.jpg"
import hero from "@/assets/hero.jpg"
import edit from "@/assets/edit.jpg"
import grain from "@/assets/grain.jpg"
import social from "@/assets/social.jpg"
import about from "@/assets/about.jpg"
import web from "@/assets/web.jpg"
import drape from "@/assets/drape.jpg"

export const portfolioFilters = [
  "All Work",
] as const

export type PortfolioFilter = (typeof portfolioFilters)[number]
export type WorkCategory = Exclude<PortfolioFilter, "All Work">

export interface Project {
  id: string
  title: string
  client: string
  category: WorkCategory
  /** Public path. Example: "/videos/project-01.mp4" */
  video: string
  poster: string
  description?: string
  aspect: "portrait" | "landscape"
  stature: "tall" | "mid" | "low"
  focus?: string
}

export const projects: Project[] = [
  {
    id: "project-01",
    title: "Project 01",
    client: "",
    category: "Project 1",
    video: "/videos/project-01.mp4",
    poster: shoot,
    aspect: "portrait",
    stature: "tall",
    focus: "center",
  },
  {
    id: "project-02",
    title: "Project 02",
    client: "",
    category: "Project 2",
    video: "/videos/project-02.mp4",
    poster: hero,
    aspect: "landscape",
    stature: "low",
    focus: "62% center",
  },
  {
    id: "project-03",
    title: "Project 03",
    client: "",
    category: "Project 3",
    video: "/videos/project-03.mp4",
    poster: edit,
    aspect: "portrait",
    stature: "tall",
    focus: "center",
  },
  {
    id: "project-04",
    title: "Project 04",
    client: "",
    category: "Project 4",
    video: "/videos/project-04.mp4",
    poster: grain,
    aspect: "portrait",
    stature: "mid",
    focus: "center",
  },
  {
    id: "project-05",
    title: "Project 05",
    client: "",
    category: "Project 5",
    video: "/videos/project-05.mp4",
    poster: social,
    aspect: "portrait",
    stature: "tall",
    focus: "center",
  },
  {
    id: "project-06",
    title: "Project 06",
    client: "",
    category: "Project 6",
    video: "/videos/project-06.mp4",
    poster: about,
    aspect: "landscape",
    stature: "low",
    focus: "center",
  },
]

export function getProjects(filter: PortfolioFilter) {
  if (filter === "All Work") return projects
  return projects.filter((project) => project.category === filter)
}
