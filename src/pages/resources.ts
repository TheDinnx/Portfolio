import { drawMap, mapHtml, reveal, treeHtml } from '../components/planets'
import type { TreeFolder } from '../components/planets'
import { resourceGroups } from '../learnData'
import type { ResourceGroup, Route } from '../types'
import { all, esc } from '../utils'
import { head } from './layout'

const maxHits = 80

function foldersOf(g: ResourceGroup): TreeFolder[] {
  const map = new Map<string, TreeFolder>()
  for (const it of g.items) {
    const key = (it.meta ?? 'links').toLowerCase()
    const folder = map.get(key) ?? { name: key, leaves: [] }
    folder.leaves.push({ name: it.title, url: it.href, desc: it.description })
    map.set(key, folder)
  }
  return [...map.values()]
}

const TREES = resourceGroups.map((g) => ({ g, folders: foldersOf(g) }))

function render(): string {
  const nodes = TREES.map(({ g, folders }) => ({
    label: g.name,
    type: g.type,
    sub: `${folders.length} branches`,
    search: `${g.name} ${g.items.map((i) => `${i.title} ${i.description} ${i.meta ?? ''}`).join(' ')}`.toLowerCase()
  }))
  return (
    head('Resources', 'docs, practice spots and tools i keep open. tap a planet or press / to search.') +
    `<div class="skfind"><input id="sq" type="search" placeholder="search resources: react, leetcode, ghidra..." autocomplete="off" spellcheck="false" aria-label="search resources"><button class="sg" id="sqc" type="button">clear</button><span class="cnt" id="sqn"></span></div><div class="skres" id="skr" hidden></div>${mapHtml(nodes)}<div class="detail" id="detail" hidden></div>`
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
    const { g, folders } = TREES[open]
    detail.innerHTML = treeHtml(g.key, `${g.items.length} links, grouped into ${folders.length} branches.`, folders, mark)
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
    TREES.forEach(({ g }, i) => {
      const catHit = needle !== '' && `${g.name} ${g.key} ${g.type}`.toLowerCase().includes(needle)
      for (const it of g.items) {
        const text = `${it.title} ${it.description} ${it.meta ?? ''}`.toLowerCase()
        if (needle && (catHit || text.includes(needle))) {
          hits.push({ i, item: it.title })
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
    count.textContent = `${hits.length} links in ${cats.size} categories`
    const shown = hits
      .slice(0, maxHits)
      .map(
        (h) =>
          `<button type="button" data-i="${h.i}" data-x="${esc(h.item.toLowerCase())}">${esc(h.item)}<small>${esc(TREES[h.i].g.name)}</small></button>`
      )
      .join('')
    const more = hits.length > maxHits ? `<span class="none">${hits.length - maxHits} more, type a longer word to narrow it</span>` : ''
    results.innerHTML = hits.length ? shown + more : '<span class="none">no link matches that, try another word</span>'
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

export const resourcesRoute: Route = {
  id: 'resources',
  hash: 'resources',
  name: 'resources',
  render,
  mount
}
