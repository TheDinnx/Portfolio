import { ICONS } from '../components/icons'
import { bindDropdown, bindGroups, setOpen } from '../components/tree'
import { tutorialFolders } from '../learnData'
import type { Route, TutorialFolder, TutorialLink } from '../types'
import { all, esc } from '../utils'
import { head } from './layout'

const levelOptions = ['all', 'beginner', 'intermediate', 'advanced']

function leaf(l: TutorialLink, folderName: string): string {
  const search = esc(`${l.title} ${l.note} ${l.level} ${folderName}`.toLowerCase())
  return `<a class="leaf" data-s="${search}" data-l="${l.level}" href="${esc(l.href)}" target="_blank" rel="noopener"><b>${esc(l.title)}</b><small>${esc(l.note)}</small><em class="lv ${l.level}">${l.level}</em></a>`
}

function folder(f: TutorialFolder): string {
  const leaves = f.items.map((l) => leaf(l, f.name)).join('')
  return `<section class="group"><button class="fh" type="button" aria-expanded="false"><span class="ficon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[f.type]}</svg></span><b>${esc(f.name)}</b><small>${f.items.length} links</small><i class="chev"></i></button><div class="fb"><div>${leaves}</div></div></section>`
}

function options(): string {
  return levelOptions
    .map((o, i) => `<button class="opt${i === 0 ? ' on' : ''}" type="button" data-v="${o}">${o}</button>`)
    .join('')
}

function render(): string {
  return (
    head('Tutorials', 'curated paths to learn full-stack. open a folder and pick a link.') +
    `<div class="rmbar"><div class="drop"><button class="sg" id="lvb" type="button">level: <span id="lvt">all</span> &#9662;</button><div class="pop" id="lvp" hidden>${options()}</div></div><button class="sg" id="expand" type="button">open all</button><button class="sg" id="collapse" type="button">close all</button></div><div class="tree">${tutorialFolders.map(folder).join('')}</div>`
  )
}

function mount(root: HTMLElement): () => void {
  const groups = bindGroups(root)
  const leaves = all<HTMLElement>('.leaf', root)

  const applyLevel = (key: string): void => {
    for (const l of leaves) l.classList.toggle('lvhide', key !== 'all' && l.dataset.l !== key)
    for (const g of groups) {
      const hit = all<HTMLElement>('.leaf', g).some((l) => !l.classList.contains('lvhide'))
      g.classList.toggle('empty', !hit)
    }
  }

  const dropdown = bindDropdown(root, 'lvb', 'lvp', 'lvt', applyLevel)

  const expand = root.querySelector<HTMLButtonElement>('#expand')
  const collapse = root.querySelector<HTMLButtonElement>('#collapse')
  if (expand) expand.onclick = () => groups.forEach((g) => setOpen(g, true))
  if (collapse) collapse.onclick = () => groups.forEach((g) => setOpen(g, false))
  if (groups[0]) setOpen(groups[0], true)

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

export const tutorialsRoute: Route = {
  id: 'tutorials',
  hash: 'tutorials',
  name: 'tutorials',
  render,
  mount
}
