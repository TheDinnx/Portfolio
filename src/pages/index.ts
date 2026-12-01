import type { Route } from '../types'
import { aboutRoute } from './about'
import { experienceRoute } from './experience'
import { projectsRoute } from './projects'
import { skillsRoute } from './skills'

export const routes: Route[] = [aboutRoute, projectsRoute, experienceRoute, skillsRoute]

export const SKILLS_INDEX = routes.indexOf(skillsRoute)
