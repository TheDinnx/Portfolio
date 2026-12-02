import { bindDropdown, bindGroups, setOpen } from '../components/tree'
import { roadmapList, CATEGORIES } from '../roadmapData'
import type { Roadmap, Route } from '../types'
import { all, esc, pad } from '../utils'
import { head } from './layout'

const storageKey = 'roadmapDone'
const lastKey = 'roadmapLast'

function readDone(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(storageKey)
    const parsed: unknown = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, boolean>) : {}
  } catch {
    return {}
  }
}

function writeDone(done: Record<string, boolean>): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify(done))
  } catch {
    return
  }
}

function readLast(): Roadmap {
  try {
    const id = localStorage.getItem(lastKey)
    return roadmapList.find((r) => r.id === id) ?? roadmapList[0]
  } catch {
    return roadmapList[0]
  }
}

function writeLast(id: string): void {
  try {
    localStorage.setItem(lastKey, id)
  } catch {
    return
  }
}

function stepHtml(r: Roadmap, si: number, done: Record<string, boolean>): string {
  const step = r.steps[si]
  const count = step.topics.filter((_, ti) => done[`${r.id}:${si}:${ti}`]).length
  const topics = step.topics
    .map((t, ti) => {
      const key = `${r.id}:${si}:${ti}`
      const search = esc(`${r.name} ${step.title} ${t}`.toLowerCase())
      return `<label class="topic" data-s="${search}"><input type="checkbox" data-k="${key}"${done[key] ? ' checked' : ''}><span class="box"></span><span class="tt">${esc(t)}</span></label>`
    })
    .join('')
  return `<section class="group"><button class="fh" type="button" aria-expanded="false"><span class="num">${pad(si + 1, 2)}</span><b>${esc(step.title)}</b><small>${count}/${step.topics.length}</small><i class="chev"></i></button><div class="fb"><div class="rtopics"><button class="sg stepbtn" type="button" data-all>tick whole step</button>${topics}</div></div></section>`
}

function treeHtml(r: Roadmap): string {
  const done = readDone()
  return r.steps.map((_, i) => stepHtml(r, i, done)).join('')
}

function optionsHtml(current: Roadmap): string {
  return CATEGORIES.map(([key, label]) => {
    const rows = roadmapList
      .filter((r) => r.category === key)
      .map(
        (r) =>
          `<button class="opt${r.id === current.id ? ' on' : ''}" type="button" data-v="${r.id}" data-c="${key}">${esc(r.name)}</button>`
      )
      .join('')
    return `<div class="grp" data-c="${key}">${label}</div>${rows}`
  }).join('')
}

function metaHtml(r: Roadmap): string {
  const topics = r.steps.reduce((n, s) => n + s.topics.length, 0)
  return `<span class="lv ${r.level}">${r.level}</span><span>~${r.weeks} weeks</span><span>${r.steps.length} steps</span><span>${topics} topics</span><span>${esc(r.category)}</span>`
}

const DIR_TEXT: Record<string, string> = {
  web: 'Interfaces and the web platform.',
  backend: 'Servers, APIs and application logic.',
  data: 'Storing, querying and moving information.',
  ops: 'Shipping and running software.',
  security: 'Attack, defend and understand.',
  core: 'The foundations under everything.'
}

function indexHtml(): string {
  const done = readDone()
  let n = 0
  return CATEGORIES.map(([key, label]) => {
    const cards = roadmapList
      .filter((r) => r.category === key)
      .map((r) => {
        const total = r.steps.reduce((sum, st) => sum + st.topics.length, 0)
        const got = Object.keys(done).filter((k) => k.startsWith(`${r.id}:`)).length
        const pct = total ? Math.min(100, (got / total) * 100) : 0
        return `<button class="rcard" type="button" data-id="${esc(r.id)}"><b>${esc(r.name)}</b><small>${r.steps.length} steps, ${got} / ${total} topics done</small><i class="rbar"><u style="width:${pct.toFixed(1)}%"></u></i></button>`
      })
      .join('')
    if (!cards) return ''
    const dir = label.replace(/\s+/g, '-')
    return `<section class="rdir" style="--i:${n++}"><h2><span class="dtag">[DIR]</span>${esc(dir)}/</h2><p>${esc(DIR_TEXT[key] ?? '')}</p><div class="rcards">${cards}</div></section>`
  }).join('')
}

function render(): string {
  const first = readLast()
  const cats = ['all', ...CATEGORIES.map(([k]) => k)]
    .map((k, i) => `<button class="sg${i === 0 ? ' on' : ''}" type="button" data-cat="${k}">${k}</button>`)
    .join('')
  const status = ['all', 'todo', 'done']
    .map((k, i) => `<button class="sg${i === 0 ? ' on' : ''}" type="button" data-st="${k}">${k}</button>`)
    .join('')
  return (
    head('Roadmaps', `${roadmapList.length} paths. pick one, open each step and tick what you have learned.`) +
    `<div id="rmindex">${indexHtml()}</div><div id="rmdetail" hidden><div class="rmbar"><button class="sg" id="rmback" type="button">&larr; all roadmaps</button></div><div class="rmcats" id="rmc">${cats}</div><div class="rmbar"><div class="drop"><button class="sg" id="rmb" type="button">roadmap: <span id="rmt">${esc(first.name)}</span> &#9662;</button><div class="pop" id="rmp" hidden>${optionsHtml(first)}</div></div><div class="prog"><i id="pf"></i><span id="pt"></span></div><span class="sep2"></span><div class="rmcats" id="rms" style="margin:0">${status}</div></div><div class="rmbar"><button class="sg" id="rnx" type="button">next up</button><button class="sg" id="rop" type="button">open all</button><button class="sg" id="rcl" type="button">close all</button><button class="sg" id="rrd" type="button">random path</button><button class="sg" id="rst" type="button">reset</button></div><div class="rmmeta" id="rmm">${metaHtml(first)}</div><p class="rmdesc" id="rmd">${esc(first.description)}</p><div class="tree" id="tree">${treeHtml(first)}</div></div>`
  )
}

function mount(root: HTMLElement): () => void {
  const tree = root.querySelector<HTMLElement>('#tree')
  const bar = root.querySelector<HTMLElement>('#pf')
  const text = root.querySelector<HTMLElement>('#pt')
  const desc = root.querySelector<HTMLElement>('#rmd')
  const meta = root.querySelector<HTMLElement>('#rmm')
  const label = root.querySelector<HTMLElement>('#rmt')
  const pop = root.querySelector<HTMLElement>('#rmp')
  const next = root.querySelector<HTMLButtonElement>('#rnx')
  const expand = root.querySelector<HTMLButtonElement>('#rop')
  const collapse = root.querySelector<HTMLButtonElement>('#rcl')
  const random = root.querySelector<HTMLButtonElement>('#rrd')
  const reset = root.querySelector<HTMLButtonElement>('#rst')
  const index = root.querySelector<HTMLElement>('#rmindex')
  const wrap = root.querySelector<HTMLElement>('#rmdetail')
  const back = root.querySelector<HTMLButtonElement>('#rmback')
  if (!tree || !bar || !text || !desc || !meta || !label || !pop || !next || !expand || !collapse || !random || !reset || !index || !wrap || !back) {
    return () => {}
  }

  let current = readLast()
  let category = 'all'
  let status = 'all'
  let groups: HTMLElement[] = []

  const applyStatus = (): void => {
    for (const t of all<HTMLElement>('.topic', tree)) {
      const checked = t.querySelector<HTMLInputElement>('input')?.checked ?? false
      t.classList.toggle('fhide', (status === 'todo' && checked) || (status === 'done' && !checked))
    }
    for (const g of all<HTMLElement>('.group', tree)) {
      const visible = all<HTMLElement>('.topic', g).some((t) => !t.classList.contains('fhide'))
      g.classList.toggle('fhide', !visible)
    }
  }

  const refresh = (): void => {
    const boxes = all<HTMLInputElement>('input[type=checkbox]', tree)
    const total = boxes.length
    const doneCount = boxes.filter((b) => b.checked).length
    bar.style.width = `${total ? (doneCount / total) * 100 : 0}%`
    text.textContent = `${doneCount}/${total} topics`
    for (const g of all<HTMLElement>('.group', tree)) {
      const inner = all<HTMLInputElement>('input[type=checkbox]', g)
      const small = g.querySelector<HTMLElement>('.fh small')
      if (small) small.textContent = `${inner.filter((b) => b.checked).length}/${inner.length}`
      g.classList.toggle('done', inner.length > 0 && inner.every((b) => b.checked))
    }
    const open = boxes.find((b) => !b.checked)
    if (open) {
      const topic = open.closest('.topic')?.querySelector('.tt')?.textContent ?? ''
      const step = open.closest('.group')?.querySelector('.fh b')?.textContent ?? ''
      next.textContent = `next up: ${step} / ${topic}`
      next.disabled = false
    } else {
      next.textContent = 'path complete'
      next.disabled = true
    }
  }

  const save = (b: HTMLInputElement): void => {
    const done = readDone()
    const key = b.dataset.k ?? ''
    if (b.checked) done[key] = true
    else delete done[key]
    writeDone(done)
  }

  const bindTree = (): void => {
    groups = bindGroups(tree)
    for (const b of all<HTMLInputElement>('input[type=checkbox]', tree)) b.onchange = () => {
      save(b)
      refresh()
    }
    for (const btn of all<HTMLButtonElement>('[data-all]', tree)) {
      btn.onclick = () => {
        const boxes = all<HTMLInputElement>('input[type=checkbox]', btn.closest('.group') as HTMLElement)
        const target = !boxes.every((b) => b.checked)
        for (const b of boxes) {
          b.checked = target
          save(b)
        }
        btn.textContent = target ? 'untick whole step' : 'tick whole step'
        refresh()
        applyStatus()
      }
    }
    if (groups[0]) setOpen(groups[0], true)
    refresh()
    applyStatus()
  }

  const show = (id: string): void => {
    const nextRoad = roadmapList.find((r) => r.id === id)
    if (!nextRoad) return
    current = nextRoad
    writeLast(id)
    label.textContent = nextRoad.name
    for (const o of all<HTMLElement>('.opt', pop)) o.classList.toggle('on', o.dataset.v === id)
    tree.innerHTML = treeHtml(nextRoad)
    desc.textContent = nextRoad.description
    meta.innerHTML = metaHtml(nextRoad)
    bindTree()
  }

  const filterOptions = (): void => {
    for (const el of all<HTMLElement>('.opt, .grp', pop)) {
      el.hidden = category !== 'all' && el.dataset.c !== category
    }
    if (category !== 'all' && current.category !== category) {
      const first = roadmapList.find((r) => r.category === category)
      if (first) show(first.id)
    }
  }

  bindTree()

  for (const c of all<HTMLButtonElement>('#rmc .sg', root)) {
    c.onclick = () => {
      category = c.dataset.cat ?? 'all'
      for (const o of all<HTMLButtonElement>('#rmc .sg', root)) o.classList.toggle('on', o === c)
      filterOptions()
    }
  }

  for (const s of all<HTMLButtonElement>('#rms .sg', root)) {
    s.onclick = () => {
      status = s.dataset.st ?? 'all'
      for (const o of all<HTMLButtonElement>('#rms .sg', root)) o.classList.toggle('on', o === s)
      applyStatus()
    }
  }

  next.onclick = () => {
    const box = all<HTMLInputElement>('input[type=checkbox]', tree).find((b) => !b.checked)
    const group = box?.closest<HTMLElement>('.group')
    if (!group) return
    setOpen(group, true)
    group.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }

  expand.onclick = () => groups.forEach((g) => setOpen(g, true))
  collapse.onclick = () => groups.forEach((g) => setOpen(g, false))

  random.onclick = () => {
    const pool = roadmapList.filter((r) => r.id !== current.id && (category === 'all' || r.category === category))
    if (pool.length) show(pool[Math.floor(Math.random() * pool.length)].id)
  }

  reset.onclick = () => {
    const done = readDone()
    for (const k of Object.keys(done)) {
      if (k.startsWith(`${current.id}:`)) delete done[k]
    }
    writeDone(done)
    for (const b of all<HTMLInputElement>('input[type=checkbox]', tree)) b.checked = false
    refresh()
    applyStatus()
  }

  const showIndex = (): void => {
    index.innerHTML = indexHtml()
    index.hidden = false
    wrap.hidden = true
  }

  const openRoad = (id: string): void => {
    show(id)
    index.hidden = true
    wrap.hidden = false
    wrap.scrollIntoView({ block: 'start' })
  }

  index.onclick = (e) => {
    const card = (e.target as HTMLElement).closest<HTMLButtonElement>('.rcard')
    if (card?.dataset.id) openRoad(card.dataset.id)
  }
  back.onclick = showIndex

  const dropdown = bindDropdown(root, 'rmb', 'rmp', 'rmt', show)

  const onKey = (e: KeyboardEvent): void => {
    if (e.key !== 'Escape') return
    if (dropdown?.isOpen()) dropdown.close()
    else groups.forEach((g) => setOpen(g, false))
  }
  document.addEventListener('keydown', onKey)

  return () => {
    document.removeEventListener('keydown', onKey)
    dropdown?.destroy()
  }
}

export const roadmapsRoute: Route = {
  id: 'roadmaps',
  hash: 'roadmaps',
  name: 'roadmaps',
  render,
  mount
}
