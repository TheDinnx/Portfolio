const TARGET = '.pfp'

export function initClearZone(): void {
  const body = document.body
  let key = ''

  const step = (): void => {
    const el = document.querySelector<HTMLElement>(TARGET)
    if (!el) {
      if (key !== '') {
        key = ''
        body.classList.remove('zone')
      }
    } else {
      const r = el.getBoundingClientRect()
      const next = `${r.left}|${r.top}|${r.width}|${r.height}`
      if (next !== key) {
        key = next
        body.style.setProperty('--zx', `${r.left}px`)
        body.style.setProperty('--zy', `${r.top}px`)
        body.style.setProperty('--zw', `${r.width}px`)
        body.style.setProperty('--zh', `${r.height}px`)
        body.classList.add('zone')
      }
    }
    requestAnimationFrame(step)
  }

  requestAnimationFrame(step)
}
