import { initBackgroundScale, initStars } from './components/stars'
import { initClock } from './components/clock'
import { initRipple } from './components/ripple'
import { initTilt } from './components/tilt'
import { initBurst } from './components/burst'
import { initStatusLink } from './components/statusLink'
import { initFind } from './components/find'
import { initFx, toggleCrt } from './components/fx'
import { initZoomGuard } from './components/zoomGuard'
import { initClearZone } from './components/clearZone'
import { initPlayer } from './components/player'
import { initWindowControls } from './components/windowControls'
import { PLAYLIST, PROFILE } from './data'
import { LEARN_INDEX, SKILLS_INDEX, routes } from './pages'
import { Router } from './router'
import { all, byId } from './utils'
import { initVisits, visitLabel } from './visits'

const view = byId('view')
const docStatus = initStatusLink()
const back = byId<HTMLButtonElement>('back')
const forward = byId<HTMLButtonElement>('fwd')
const tabs = all<HTMLButtonElement>('.tb[data-p]')

let loadTimer = 0

function stagger(): void {
  let n = 0
  for (const el of all<HTMLElement>('.item, .group, .rgroup, .node, .leaf, .rmbar > *, .badges .bd', view)) {
    el.style.setProperty('--i', String(Math.min(n++, 24)))
  }
}

function playLoad(): void {
  stagger()
  view.classList.remove('loading')
  void view.offsetWidth
  view.classList.add('loading')
  window.clearTimeout(loadTimer)
  loadTimer = window.setTimeout(() => view.classList.remove('loading'), 900)
}

function reveal(): void {
  document.body.classList.remove('booting')
  document.body.classList.add('booted')
  window.setTimeout(() => document.body.classList.remove('booted'), 900)
}

function whenReady(): void {
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve()
  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, 1400))
  void Promise.race([fonts, timeout]).then(() => requestAnimationFrame(reveal))
}

const reloadBtn = byId<HTMLButtonElement>('reload')

function spinReload(): void {
  reloadBtn.classList.remove('spin')
  void reloadBtn.offsetWidth
  reloadBtn.classList.add('spin')
  window.setTimeout(() => reloadBtn.classList.remove('spin'), 650)
}

const router = new Router(routes, view, (route, index) => {
  playLoad()
  back.disabled = !router.canBack
  forward.disabled = !router.canForward
  docStatus.set('Document: Loading...')
  byId('url').textContent = `${PROFILE.site}/#${route.hash}`
  byId('ttl').textContent = `Netscape - [Wired Node: ${route.name}]`
  for (const b of tabs) b.classList.toggle('on', Number(b.dataset.p) === index)
  setTimeout(() => {
    docStatus.set('Document: Done')
  }, 200)
})

const player = initPlayer(PLAYLIST, 0)

const find = initFind(view, () => {
  if (router.index !== SKILLS_INDEX && router.index < LEARN_INDEX) router.open(SKILLS_INDEX)
}, () =>
  router.index >= LEARN_INDEX ? `search ${routes[router.index].name.toLowerCase()}` : 'search skills'
)

initRipple()
initTilt()
initBurst()
initStars()
initBackgroundScale()
initClock()
initFx()
initZoomGuard()
initClearZone()
initWindowControls(() => player.stop())

byId('vis').textContent = visitLabel()
void initVisits()

for (const b of tabs) b.onclick = () => router.open(Number(b.dataset.p))
back.onclick = () => router.back()
forward.onclick = () => router.forward()
byId('home').onclick = () => router.open(0)
reloadBtn.onclick = () => {
  spinReload()
  router.reload()
}

document.addEventListener('keydown', (e: KeyboardEvent) => {
  if (find.isInput(e.target)) {
    if (e.key === 'Escape') {
      find.close()
      find.blur()
    }
    return
  }
  const tag = (e.target as HTMLElement | null)?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA') return
  if (e.ctrlKey || e.metaKey || e.altKey) return
  if (e.key >= '1' && e.key <= String(routes.length)) router.open(Number(e.key) - 1)
  else if (e.key === '/') {
    e.preventDefault()
    const sq = view.querySelector<HTMLInputElement>('#sq')
    if (sq) sq.focus()
    else find.open()
  } else if (e.key === 'm') player.toggle()
  else if (e.key === 'c') toggleCrt()
  else if (e.key === 'Escape') find.close()
})

router.start()
whenReady()
