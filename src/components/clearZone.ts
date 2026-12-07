const TARGET = '.pfp img'

export function initClearZone(): void {
  const top = document.createElement('img')
  top.alt = ''
  top.setAttribute('aria-hidden', 'true')
  top.style.cssText =
    'position:absolute;left:0;top:0;z-index:101;display:none;margin:0;pointer-events:none;object-fit:cover;object-position:center'
  document.body.appendChild(top)

  const hide = (): void => {
    top.style.display = 'none'
  }

  const place = (): void => {
    const img = document.querySelector<HTMLImageElement>(TARGET)
    const covered = document.querySelector('#find.on, .fxpop:not([hidden]), #win.off')
    if (!img || covered) return hide()

    const r = img.getBoundingClientRect()
    if (!r.width || !r.height) return hide()

    const src = img.currentSrc || img.src
    if (top.src !== src) top.src = src

    top.style.display = 'block'
    top.style.width = `${r.width}px`
    top.style.height = `${r.height}px`

    const now = top.getBoundingClientRect()
    const dx = r.left - now.left
    const dy = r.top - now.top
    if (Math.abs(dx) > 0.5) top.style.left = `${parseFloat(top.style.left) + dx}px`
    if (Math.abs(dy) > 0.5) top.style.top = `${parseFloat(top.style.top) + dy}px`

    const view = document.querySelector('#view')?.getBoundingClientRect()
    const cutTop = view ? Math.max(0, view.top - r.top) : 0
    const cutBottom = view ? Math.max(0, r.bottom - view.bottom) : 0
    top.style.clipPath = `inset(${cutTop}px 0 ${cutBottom}px 0)`
  }

  const step = (): void => {
    place()
    requestAnimationFrame(step)
  }

  requestAnimationFrame(step)
}
