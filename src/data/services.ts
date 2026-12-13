import type { WorkCategory } from "@/data/portfolio"

export interface Service {
  id: string
  index: string
  name: string
  category: WorkCategory
  lines: string[]
  /** Which line index uses the italic serif. */
  serifLine: number
  description: string
}

export const services: Service[] = [
  {
    id: "shoot",
    index: "01",
    name: "Shoot",
    category: "Shoot",
    lines: ["Capture the moment.", "Create the impact."],
    serifLine: 1,
    description:
      "Professional photoshoots, brand campaigns, product photography, cinematic videography, promotional shoots, and creative production.",
  },
  {
    id: "edit",
    index: "02",
    name: "Edit",
    category: "Editing",
    lines: ["Every frame tells a story."],
    serifLine: 0,
    description:
      "Professional reel editing, cinematic editing, transitions, color grading, motion graphics, promotional videos, and visual storytelling.",
  },
  {
    id: "social",
    index: "03",
    name: "Social Media",
    category: "Social Media",
    lines: ["Turn attention into connection."],
    serifLine: 0,
    description:
      "Complete social media management, content strategy, creative planning, account management, audience engagement, and brand development.",
  },
  {
    id: "web",
    index: "04",
    name: "Website Development",
    category: "Website Development",
    lines: ["Built to impress.", "Designed to convert."],
    serifLine: 1,
    description:
      "Modern websites, professional UI/UX design, responsive development, premium animations, and digital brand experiences.",
  },
]

export const whyPoints = [
  "Creative-first thinking",
  "Professional production",
  "Strategic social media execution",
  "Quality-driven editing",
  "Modern website experiences",
  "Attention to brand identity",
] as const

export const inquiryServices = [
  "Shoot",
  "Edit",
  "Social Media Management",
  "Website Development",
  "Multiple Services",
] as const
