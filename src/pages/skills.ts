import { drawMap, mapHtml, reveal, treeHtml } from '../components/planets'
import { SKILLS } from '../data'
import type { Route } from '../types'
import { all, esc } from '../utils'
import { head } from './layout'

function render(): string {
  const nodes = SKILLS.map((s) => ({
    label: s.short,
    type: s.type,
    sub: `${s.groups.length} branches`,
    search: `${s.category} ${s.items.join(' ')}`.toLowerCase()
  }))
  return (
    head('Skills', 'tools and technologies i work with. tap a planet or search.') +
    `<div class="skfind"><input id="sq" type="search" placeholder="search skills: react, docker, redis..." autocomplete="off" spellcheck="false" aria-label="search skills"><button class="sg" id="sqc" type="button">clear</button><span class="cnt" id="sqn"></span></div><div class="skres" id="skr" hidden></div>${mapHtml(nodes)}<div class="detail" id="detail" hidden></div>`
  )
}

function mount(root: HTMLElement): () => void {
  const map = root.querySelector<HTMLElement>('#map')
  const detail = root.querySelector<HTMLElement>('#detail')
  const input = root.querySelector<HTMLInputElement>('#sq')
  const clear = root.querySelector<HTMLButtonElement>('#sqc')
  const count = root.querySelector<HTMLElement>('#sqn')
  const results = root.querySelector<HTMLElement>('#skr')
  if (!map || !detail || !input || !clear || !count || !results) return () => {}

  const nodes = all<HTMLButtonElement>('.node', map)
  let open = -1
  let mark = ''

  const paint = (): void => {
    nodes.forEach((n, k) => n.classList.toggle('on', k === open))
    if (open < 0) {
      detail.hidden = true
      return
    }
    const s = SKILLS[open]
    const folders = s.groups.map((g) => ({
      name: g.name,
      leaves: g.items.map((x) => ({ name: x.name, url: x.url, desc: x.desc }))
    }))
    detail.innerHTML = treeHtml(s.short.toLowerCase(), s.description, folders, mark)
    reveal(detail)
    detail.hidden = false
    const target = detail.querySelector<HTMLElement>('.sleaf.mark') ?? detail
    target.scrollIntoView({ block: mark ? 'center' : 'nearest', behavior: 'smooth' })
  }

  const toggle = (i: number): void => {
    open = open === i ? -1 : i
    mark = ''
    paint()
  }

  const find = (q: string): void => {
    const needle = q.trim().toLowerCase()
    const hits: Array<{ i: number; item: string }> = []
    const cats = new Set<number>()
    SKILLS.forEach((s, i) => {
      const catHit = needle !== '' && `${s.category} ${s.short} ${s.type}`.toLowerCase().includes(needle)
      for (const item of s.items) {
        if (needle && (catHit || item.toLowerCase().includes(needle))) {
          hits.push({ i, item })
          cats.add(i)
        }
      }
    })
    nodes.forEach((n, k) => {
      n.classList.toggle('dim', needle !== '' && !cats.has(k))
      n.classList.toggle('hit', needle !== '' && cats.has(k))
    })
    if (!needle) {
      results.hidden = true
      results.innerHTML = ''
      count.textContent = ''
      return
    }
    results.hidden = false
    count.textContent = `${hits.length} skills in ${cats.size} categories`
    results.innerHTML = hits.length
      ? hits
          .map(
            (h) =>
              `<button type="button" data-i="${h.i}" data-x="${esc(h.item.toLowerCase())}">${esc(h.item)}<small>${esc(SKILLS[h.i].short)}</small></button>`
          )
          .join('')
      : '<span class="none">no skill matches that, try another word</span>'
  }

  results.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-i]')
    if (!b) return
    open = Number(b.dataset.i)
    mark = b.dataset.x ?? ''
    paint()
  }

  nodes.forEach((n, k) => {
    n.onclick = () => toggle(k)
  })

  input.addEventListener('input', () => find(input.value))
  clear.onclick = () => {
    input.value = ''
    find('')
    input.focus()
  }

  const onKey = (e: KeyboardEvent): void => {
    if (e.key !== 'Escape') return
    if (input.value) {
      input.value = ''
      find('')
    } else if (open >= 0) toggle(open)
  }
  document.addEventListener('keydown', onKey)

  const observer = new ResizeObserver(() => drawMap(map))
  observer.observe(map)
  requestAnimationFrame(() => drawMap(map))

  return () => {
    document.removeEventListener('keydown', onKey)
    observer.disconnect()
  }
}

export const skillsRoute: Route = {
  id: 'skills',
  hash: 'skills',
  name: 'skills',
  render,
  mount
}
