import type { Route } from '../types'
import { aboutRoute } from './about'
import { experienceRoute } from './experience'
import { projectsRoute } from './projects'
import { resourcesRoute } from './resources'
import { roadmapsRoute } from './roadmaps'
import { skillsRoute } from './skills'
import { tutorialsRoute } from './tutorials'

export const routes: Route[] = [
  aboutRoute,
  projectsRoute,
  experienceRoute,
  skillsRoute,
  tutorialsRoute,
  roadmapsRoute,
  resourcesRoute
]

export const SKILLS_INDEX = routes.indexOf(skillsRoute)
export const LEARN_INDEX = routes.indexOf(tutorialsRoute)
