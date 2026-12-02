import { drawMap, mapHtml, reveal, treeHtml } from '../components/planets'
import type { TreeFolder } from '../components/planets'
import { resourceGroups } from '../learnData'
import type { ResourceGroup, Route } from '../types'
import { all } from '../utils'
import { head } from './layout'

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
    `${mapHtml(nodes)}<div class="detail" id="detail" hidden></div>`
  )
}

function mount(root: HTMLElement): () => void {
  const map = root.querySelector<HTMLElement>('#map')
  const detail = root.querySelector<HTMLElement>('#detail')
  if (!map || !detail) return () => {}

  const nodes = all<HTMLButtonElement>('.node', map)
  let open = -1

  const paint = (): void => {
    nodes.forEach((n, k) => n.classList.toggle('on', k === open))
    if (open < 0) {
      detail.hidden = true
      return
    }
    const { g, folders } = TREES[open]
    detail.innerHTML = treeHtml(g.key, `${g.items.length} links, grouped into ${folders.length} branches.`, folders)
    reveal(detail)
    detail.hidden = false
    detail.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  nodes.forEach((n, k) => {
    n.onclick = () => {
      open = open === k ? -1 : k
      paint()
    }
  })

  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && open >= 0) {
      open = -1
      paint()
    }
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
