const TARGETS = 'button, .bd, .leaf, .item a, .sleaf a, .mail a'

function host(el: HTMLElement): HTMLElement {
  if (el.classList.contains('node')) return el.querySelector<HTMLElement>('.orb') ?? el
  return el
}

function spawn(el: HTMLElement, x: number, y: number): void {
  const target = host(el)
  const rect = target.getBoundingClientRect()
  const ring = target.classList.contains('orb')
  const size = ring ? target.offsetWidth : Math.max(rect.width, rect.height) * 2
  const dot = document.createElement('span')
  dot.className = ring ? 'rip ring' : 'rip'
  dot.style.width = dot.style.height = `${size}px`
  dot.style.left = ring ? '50%' : `${x - rect.left - size / 2}px`
  dot.style.top = ring ? '50%' : `${y - rect.top - size / 2}px`
  target.classList.add('rip-host')
  target.appendChild(dot)
  dot.addEventListener('animationend', () => {
    dot.remove()
    if (!target.querySelector('.rip')) target.classList.remove('rip-host')
  })
}

function pop(el: HTMLElement): void {
  el.classList.remove('tap')
  void el.offsetWidth
  el.classList.add('tap')
  window.setTimeout(() => el.classList.remove('tap'), 420)
}

export function initRipple(): void {
  document.addEventListener(
    'pointerdown',
    (e: PointerEvent) => {
      if (e.button !== 0) return
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(TARGETS)
      if (!el || (el as HTMLButtonElement).disabled) return
      spawn(el, e.clientX, e.clientY)
      pop(el)
    },
    { passive: true }
  )

  document.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    const el = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>(TARGETS)
    if (!el) return
    const r = el.getBoundingClientRect()
    spawn(el, r.left + r.width / 2, r.top + r.height / 2)
    pop(el)
  })
}
