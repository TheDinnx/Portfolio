const TARGET = '.pfp'

export function initClearZone(): void {
  const body = document.body
  let key = ''
  let current: HTMLElement | null = null
  let version = 0

  const round = (n: number): number => Math.round(n * 100) / 100

  const clear = (): void => {
    key = ''
    if (body.classList.contains('zone')) {
      body.classList.remove('zone')
      void body.offsetHeight
    }
  }

  const apply = (r: DOMRect): void => {
    body.style.setProperty('--zx', `${round(r.left)}px`)
    body.style.setProperty('--zy', `${round(r.top)}px`)
    body.style.setProperty('--zw', `${round(r.width)}px`)
    body.style.setProperty('--zh', `${round(r.height)}px`)
    body.style.setProperty('--zv', String(++version))
  }

  const invalidate = (): void => {
    key = ''
  }

  const step = (): void => {
    const el = document.querySelector<HTMLElement>(TARGET)

    if (el !== current) {
      current = el
      clear()
    }

    if (!el) {
      clear()
    } else {
      const r = el.getBoundingClientRect()
      if (r.width < 1 || r.height < 1) {
        clear()
      } else {
        const next = `${round(r.left)}|${round(r.top)}|${round(r.width)}|${round(r.height)}`
        if (next !== key) {
          const wasOn = body.classList.contains('zone')
          key = next
          apply(r)
          if (!wasOn) {
            void body.offsetHeight
            body.classList.add('zone')
          } else {
            void body.offsetHeight
          }
        }
      }
    }

    requestAnimationFrame(step)
  }

  document.addEventListener('load', invalidate, true)
  window.addEventListener('resize', invalidate)
  window.addEventListener('orientationchange', invalidate)
  window.addEventListener('pageshow', invalidate)
  window.addEventListener('hashchange', invalidate)

  requestAnimationFrame(step)
}
