export interface Profile {
  handle: string
  name: string
  role: string
  location: string
  email: string
  github: string
  githubUser: string
  telegram: string
  tiktok: string
  twitter: string
  discord: string
  site: string
  openToWork: string
}

export interface Track {
  title: string
  src: string
  artist?: string
  credits?: string
}

export interface ListItem {
  title: string
  description: string
  meta?: string
  href?: string
  topics?: string[]
}

export type SkillType =
  | 'frontend'
  | 'languages'
  | 'backend'
  | 'databases'
  | 'devops'
  | 'tools'
  | 'network'
  | 'docs'
  | 'practice'
  | 'security'
  | 'reverse'

export interface SkillLeaf {
  name: string
  url: string
  desc: string
}

export interface SkillGroup {
  name: string
  items: SkillLeaf[]
}

export interface SkillCategory {
  category: string
  short: string
  description: string
  items: string[]
  groups: SkillGroup[]
  type: SkillType
}

export interface Experience {
  role: string
  company: string
  period: string
  description: string
}

export interface Project {
  title: string
  description: string
  link: string
  tags: string[]
}

export interface SocialLink {
  cls: string
  label: string
  href?: string
  copy?: string
}

export interface Route {
  id: string
  hash: string
  name: string
  render: () => string
  mount?: (root: HTMLElement) => (() => void) | void
}

export interface Repo {
  name: string
  description: string | null
  url: string
  language: string | null
  stars: number
  topics: string[]
  pushed: string
}

export interface ActivityDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export interface Activity {
  total: number
  days: ActivityDay[]
}

export interface Donation {
  text: string
  method: string
  number: string
}

export type TutorialLevel = 'beginner' | 'intermediate' | 'advanced'

export interface TutorialLink {
  title: string
  href: string
  level: TutorialLevel
  note: string
}

export interface TutorialFolder {
  name: string
  type: SkillType
  items: TutorialLink[]
}

export interface RoadmapStep {
  title: string
  topics: string[]
}

export type RoadmapCategory = 'web' | 'backend' | 'data' | 'ops' | 'security' | 'core'

export interface Roadmap {
  id: string
  name: string
  description: string
  category: RoadmapCategory
  level: TutorialLevel
  weeks: number
  steps: RoadmapStep[]
}

export interface ResourceGroup {
  key: string
  name: string
  type: SkillType
  items: ListItem[]
}
