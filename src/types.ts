export interface Profile {
  handle: string
  name: string
  username: string
  role: string
  location: string
  email: string
  github: string
  telegram: string
  tiktok: string
  twitter: string
  discord: string
  host: string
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
}

export type SkillType = 'frontend' | 'backend' | 'devops' | 'tools'

export interface SkillCategory {
  category: string
  description: string
  items: string[]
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
  path: string
  name: string
  render: () => string
  mount?: (root: HTMLElement) => (() => void) | void
}
