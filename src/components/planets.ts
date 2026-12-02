import type { SkillType } from '../types'
import { all, esc } from '../utils'
import { ICONS } from './icons'

const RX = 33
const RY = 33

export interface PlanetNode {
  label: string
  type: SkillType
  sub: string
  search: string
}

export interface TreeLeaf {
  name: string
  url?: string
  desc: string
}

export interface TreeFolder {
  name: string
  leaves: TreeLeaf[]
}

function ringLinks(n: number): Array<readonly [number, number, boolean]> {
  const out: Array<readonly [number, number, boolean]> = []
  for (let i = 0; i < n; i++) out.push([i, (i + 1) % n, false])
  if (n > 4) for (let i = 0; i < n; i++) out.push([i, (i + 2) % n, true])
  return out
}

export function mapHtml(nodes: readonly PlanetNode[]): string {
  const n = nodes.length
  const html = nodes
    .map((p, i) => {
      const a = ((-90 + (360 / n) * i) * Math.PI) / 180
      const x = (50 + RX * Math.cos(a)).toFixed(2)
      const y = (50 + RY * Math.sin(a)).toFixed(2)
      return `<button class="node" type="button" style="left:${x}%;top:${y}%;--i:${i}" data-i="${i}" data-s="${esc(p.search)}"><span class="orb"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[p.type]}</svg><i class="orbit"></i></span><b>${esc(p.label)}</b><small>${esc(p.sub)}</small></button>`
    })
    .join('')
  return `<div class="map" id="map"><svg class="lines" aria-hidden="true"></svg><i class="hub"></i><div class="nodes">${html}</div></div>`
}

export function drawMap(map: HTMLElement): void {
  const svg = map.querySelector<SVGSVGElement>('svg.lines')
  if (!svg) return
  const w = map.clientWidth
  const h = map.clientHeight
  const pts = all<HTMLElement>('.node', map).map((n) => {
    if (!n.offsetParent) return null
    return [(parseFloat(n.style.left) / 100) * w, (parseFloat(n.style.top) / 100) * h] as const
  })
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
  svg.innerHTML = ringLinks(pts.length)
    .map(([a, b, chord]) => {
      const p = pts[a]
      const q = pts[b]
      return p && q
        ? `<line class="${chord ? 'ch' : 'rg'}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`
        : ''
    })
    .join('')
}

export function treeHtml(root: string, desc: string, folders: readonly TreeFolder[], mark = ''): string {
  const body = folders
    .map((f) => {
      const leaves = f.leaves
        .map((l) => {
          const cls = mark && l.name.toLowerCase() === mark ? 'sleaf mark' : 'sleaf'
          const name = l.url
            ? `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.name)}</a>`
            : `<span class="nm">${esc(l.name)}</span>`
          return `<div class="${cls}">${name}<small>&middot; ${esc(l.desc)}</small></div>`
        })
        .join('')
      return `<div class="sfold"><h4>${esc(f.name)}/</h4><div class="sbranch">${leaves}</div></div>`
    })
    .join('')
  return `<h3 class="sroot"><i>+</i>/${esc(root)}</h3><p class="sdesc">${esc(desc)}</p><div class="stree">${body}</div>`
}

export function reveal(detail: HTMLElement): void {
  let step = 0
  for (const el of all<HTMLElement>('.sroot, .sdesc, .sfold, .sleaf', detail)) {
    el.style.setProperty('--i', String(Math.min(step++, 70)))
  }
}
