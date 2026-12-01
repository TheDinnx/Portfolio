import { TICKER } from '../data'
import type { ListItem } from '../types'
import { esc } from '../utils'

export function head(title: string, sub: string): string {
  return `<div class="ticker"><div>${TICKER}${TICKER}</div></div><h1>${title}</h1><p class="hello">${sub}</p>`
}

export function list(items: readonly ListItem[]): string {
  return items
    .map((it) => {
      const topics = it.topics ?? []
      const search = `${it.title} ${it.description} ${it.meta ?? ''} ${topics.join(' ')}`.toLowerCase()
      const title = it.href
        ? `<a href="${esc(it.href)}" target="_blank" rel="noopener">${esc(it.title)}</a>`
        : esc(it.title)
      const tags = topics.length
        ? `<div class="topics">${topics.map((t) => `<span>#${esc(t)}</span>`).join('')}</div>`
        : ''
      const meta = it.meta ? `<small class="tags">${esc(it.meta)}</small>` : ''
      return `<div class="item" data-s="${esc(search)}"><b>${title}</b><small>${esc(it.description)}</small>${tags}${meta}</div>`
    })
    .join('')
}
