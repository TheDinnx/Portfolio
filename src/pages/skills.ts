import { ICONS } from '../components/icons'
import { SKILLS } from '../data'
import type { Route, SkillCategory } from '../types'
import { all, esc } from '../utils'
import { head } from './layout'

const RX = 33
const RY = 33

function ringLinks(n: number): Array<readonly [number, number, boolean]> {
  const out: Array<readonly [number, number, boolean]> = []
  for (let i = 0; i < n; i++) out.push([i, (i + 1) % n, false])
  for (let i = 0; i < n; i++) out.push([i, (i + 2) % n, true])
  return out
}

const LINKS = ringLinks(SKILLS.length)

function node(s: SkillCategory, i: number): string {
  const a = ((-90 + (360 / SKILLS.length) * i) * Math.PI) / 180
  const x = (50 + RX * Math.cos(a)).toFixed(2)
  const y = (50 + RY * Math.sin(a)).toFixed(2)
  const search = esc(`${s.category} ${s.items.join(' ')}`.toLowerCase())
  return `<button class="node" type="button" style="left:${x}%;top:${y}%" data-i="${i}" data-s="${search}"><span class="orb"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.type]}</svg><i class="orbit"></i></span><b>${esc(s.short)}</b><small>${s.items.length} skills</small></button>`
}

function render(): string {
  return (
    head('Skills', 'tools and technologies i work with. tap a planet.') +
    `<div class="map" id="map"><svg class="lines" aria-hidden="true"></svg><i class="hub"></i><div class="nodes">${SKILLS.map(node).join('')}</div></div><div class="detail" id="detail" hidden></div>`
  )
}

function draw(map: HTMLElement): void {
  const svg = map.querySelector<SVGSVGElement>('svg.lines')
  if (!svg) return
  const box = map.getBoundingClientRect()
  const pts = all<HTMLElement>('.orb', map).map((o) => {
    if (!o.offsetParent) return null
    const r = o.getBoundingClientRect()
    return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2] as const
  })
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`)
  svg.innerHTML = LINKS.map(([a, b, chord]) => {
    const p = pts[a]
    const q = pts[b]
    return p && q
      ? `<line class="${chord ? 'ch' : 'rg'}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`
      : ''
  }).join('')
}

function mount(root: HTMLElement): () => void {
  const map = root.querySelector<HTMLElement>('#map')
  const detail = root.querySelector<HTMLElement>('#detail')
  if (!map || !detail) return () => {}

  const nodes = all<HTMLButtonElement>('.node', map)
  let open = -1

  const toggle = (i: number): void => {
    open = open === i ? -1 : i
    nodes.forEach((n, k) => n.classList.toggle('on', k === open))
    if (open < 0) {
      detail.hidden = true
      return
    }
    const s = SKILLS[open]
    detail.innerHTML = `<h3>${esc(s.category)}</h3><p>${esc(s.description)}</p><div class="chips">${s.items.map((x) => `<span>${esc(x)}</span>`).join('')}</div>`
    detail.hidden = false
    detail.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  nodes.forEach((n, k) => {
    n.onclick = () => toggle(k)
  })

  const onKey = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && open >= 0) toggle(open)
  }
  document.addEventListener('keydown', onKey)

  const observer = new ResizeObserver(() => draw(map))
  observer.observe(map)
  requestAnimationFrame(() => draw(map))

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
