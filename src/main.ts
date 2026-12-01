import './styles/main.css'
import { initBackgroundScale, initStars } from './components/stars'
import { initClock } from './components/clock'
import { initFind } from './components/find'
import { initFx, toggleCrt } from './components/fx'
import { initPlayer } from './components/player'
import { initWindowControls } from './components/windowControls'
import { PLAYLIST, PROFILE } from './data'
import { SKILLS_INDEX, routes } from './pages'
import { Router } from './router'
import { all, byId } from './utils'
import { initVisits, visitLabel } from './visits'

const view = byId('view')
const status = byId('st')
const back = byId<HTMLButtonElement>('back')
const forward = byId<HTMLButtonElement>('fwd')
const tabs = all<HTMLButtonElement>('.tb[data-p]')

const router = new Router(routes, view, (route, index) => {
  back.disabled = !router.canBack
  forward.disabled = !router.canForward
  status.textContent = 'Document: Loading...'
  byId('url').textContent = `${PROFILE.site}/#${route.hash}`
  byId('ttl').textContent = `Netscape - [Wired Node: ${route.name}]`
  for (const b of tabs) b.classList.toggle('on', Number(b.dataset.p) === index)
  setTimeout(() => {
    status.textContent = 'Document: Done'
  }, 200)
})

const player = initPlayer(PLAYLIST, 0)

const find = initFind(view, () => {
  if (router.index !== SKILLS_INDEX) router.open(SKILLS_INDEX)
})

initStars()
initBackgroundScale()
initClock()
initFx()
initWindowControls(() => player.stop())

byId('vis').textContent = visitLabel()
void initVisits()

for (const b of tabs) b.onclick = () => router.open(Number(b.dataset.p))
back.onclick = () => router.back()
forward.onclick = () => router.forward()
byId('home').onclick = () => router.open(0)
byId('reload').onclick = () => router.reload()

document.addEventListener('keydown', (e: KeyboardEvent) => {
  if (find.isInput(e.target)) {
    if (e.key === 'Escape') {
      find.close()
      find.blur()
    }
    return
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return
  if (e.key >= '1' && e.key <= '4') router.open(Number(e.key) - 1)
  else if (e.key === '/') {
    e.preventDefault()
    find.open()
  } else if (e.key === 'm') player.toggle()
  else if (e.key === 'c') toggleCrt()
  else if (e.key === 'Escape') find.close()
})

router.start()
