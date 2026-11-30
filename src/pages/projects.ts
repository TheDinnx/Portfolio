import { PROJECTS } from '../data'
import type { Route } from '../types'
import { head, list } from './layout'

export const projectsRoute: Route = {
  id: 'projects',
  path: '/projects',
  name: 'projects',
  render: () =>
    head('Projects', 'things i have built and shipped.') +
    list(
      PROJECTS.map((p) => ({
        title: p.title,
        description: p.description,
        meta: p.tags.join(' · '),
        href: p.link
      }))
    )
}
