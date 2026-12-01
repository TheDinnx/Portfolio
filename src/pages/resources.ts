import { ICONS } from '../components/icons'
import { resourceGroups } from '../learnData'
import type { ResourceGroup, Route } from '../types'
import { all, esc } from '../utils'
import { head, list } from './layout'

function group(g: ResourceGroup): string {
  return `<section class="rgroup" data-c="${g.key}"><h2><span class="ficon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[g.type]}</svg></span>${esc(g.name)}</h2>${list(g.items)}</section>`
}

function render(): string {
  const chips = ['all', ...resourceGroups.map((g) => g.key)]
    .map((k, i) => `<button class="sg${i === 0 ? ' on' : ''}" type="button" data-v="${k}">${k}</button>`)
    .join('')
  return (
    head('Resources', 'docs, practice spots and tools i keep open. press / to search.') +
    `<div class="rmbar" id="chips">${chips}</div>${resourceGroups.map(group).join('')}`
  )
}

function mount(root: HTMLElement): () => void {
  const chips = all<HTMLButtonElement>('#chips .sg', root)
  const groups = all<HTMLElement>('.rgroup', root)

  const apply = (key: string): void => {
    for (const c of chips) c.classList.toggle('on', c.dataset.v === key)
    for (const g of groups) g.classList.toggle('lvhide', key !== 'all' && g.dataset.c !== key)
  }

  for (const c of chips) {
    c.onclick = () => apply(c.dataset.v ?? 'all')
  }

  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') apply('all')
  }
  document.addEventListener('keydown', onKey)

  return () => document.removeEventListener('keydown', onKey)
}

export const resourcesRoute: Route = {
  id: 'resources',
  hash: 'resources',
  name: 'resources',
  render,
  mount
}
