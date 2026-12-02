export function initZoomGuard(): void {
  const vv = window.visualViewport
  if (!vv) return
  let zoomed = false

  const check = (): void => {
    const now = vv.scale > 1.02
    if (now === zoomed) return
    zoomed = now
    document.body.classList.toggle('zoomed', now)
  }

  vv.addEventListener('resize', check)
  vv.addEventListener('scroll', check)
  check()
}
