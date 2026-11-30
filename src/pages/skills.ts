import { SKILLS } from '../data'
import type { Route } from '../types'
import { head, list } from './layout'

export const skillsRoute: Route = {
  id: 'skills',
  path: '/skills',
  name: 'skills',
  render: () =>
    head('Skills', 'tools and technologies i work with.') +
    list(
      SKILLS.map((s) => ({
        title: s.category,
        description: s.description,
        meta: s.items.join(' · ')
      }))
    )
}
