export function initZoomGuard(): void {
  const vv = window.visualViewport
  if (!vv) return

  const layer = document.createElement('div')
  layer.id = 'zoomFx'
  layer.setAttribute('aria-hidden', 'true')
  document.body.appendChild(layer)

  const root = document.documentElement.style
  let zoomed = false
  let frame = 0

  const place = (): void => {
    frame = 0
    const scale = vv.scale
    const now = scale > 1.02
    if (now !== zoomed) {
      zoomed = now
      document.body.classList.toggle('zoomed', now)
    }
    if (!now) return
    root.setProperty('--vvs', String(scale))
    layer.style.width = `${vv.width * scale}px`
    layer.style.height = `${vv.height * scale}px`
    layer.style.transform = `translate(${vv.offsetLeft}px, ${vv.offsetTop}px) scale(${1 / scale})`
  }

  const queue = (): void => {
    if (!frame) frame = requestAnimationFrame(place)
  }

  vv.addEventListener('resize', queue)
  vv.addEventListener('scroll', queue)
  place()
}
