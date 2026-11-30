import { EXPERIENCE } from '../data'
import type { Route } from '../types'
import { head, list } from './layout'

export const experienceRoute: Route = {
  id: 'experience',
  path: '/experience',
  name: 'experience',
  render: () =>
    head('Experience', 'where i have worked.') +
    list(
      EXPERIENCE.map((e) => ({
        title: e.role,
        description: e.description,
        meta: `${e.company} · ${e.period}`
      }))
    )
}
