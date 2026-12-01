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
  return `<button class="node" type="button" style="left:${x}%;top:${y}%" data-i="${i}" data-s="${search}"><span class="orb"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.type]}</svg><i class="orbit"></i></span><b>${esc(s.short)}</b><small>${s.groups.length} branches</small></button>`
}

function render(): string {
  return (
    head('Skills', 'tools and technologies i work with. tap a planet or search.') +
    `<div class="skfind"><input id="sq" type="search" placeholder="search skills: react, docker, redis..." autocomplete="off" spellcheck="false" aria-label="search skills"><button class="sg" id="sqc" type="button">clear</button><span class="cnt" id="sqn"></span></div><div class="skres" id="skr" hidden></div><div class="map" id="map"><svg class="lines" aria-hidden="true"></svg><i class="hub"></i><div class="nodes">${SKILLS.map(node).join('')}</div></div><div class="detail" id="detail" hidden></div>`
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
    const folders = s.groups
      .map((g) => {
        const leaves = g.items
          .map((x) => {
            const cls = mark && x.name.toLowerCase() === mark ? 'sleaf mark' : 'sleaf'
            return `<div class="${cls}"><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.name)}</a><small>&middot; ${esc(x.desc)}</small></div>`
          })
          .join('')
        return `<div class="sfold"><h4>${esc(g.name)}/</h4><div class="sbranch">${leaves}</div></div>`
      })
      .join('')
    detail.innerHTML = `<h3 class="sroot"><i>+</i>/${esc(s.short.toLowerCase())}</h3><p class="sdesc">${esc(s.description)}</p><div class="stree">${folders}</div>`
    let step = 0
    for (const el of all<HTMLElement>('.sroot, .sdesc, .sfold, .sleaf', detail)) {
      el.style.setProperty('--i', String(Math.min(step++, 70)))
    }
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
