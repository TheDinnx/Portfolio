const TARGET = '.pfp'
const STYLE_ID = 'clear-zone-style'

export function initClearZone(): void {
  const body = document.body

  let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null
  if (!style) {
    style = document.createElement('style')
    style.id = STYLE_ID
    document.head.appendChild(style)
  }

  let key = ''
  let current: HTMLElement | null = null
  let tick = 0

  const round = (n: number): number => Math.round(n * 100) / 100

  const maskRules = (px: number, py: number, w: number, h: number, alpha: string): string => {
    const full = 'linear-gradient(#000, #000)'
    const hole = `linear-gradient(rgba(0,0,0,${alpha}), rgba(0,0,0,${alpha}))`
    return `
      -webkit-mask-image: ${full}, ${hole};
      mask-image: ${full}, ${hole};
      -webkit-mask-size: 100% 100%, ${w}px ${h}px;
      mask-size: 100% 100%, ${w}px ${h}px;
      -webkit-mask-position: 0 0, ${px}px ${py}px;
      mask-position: 0 0, ${px}px ${py}px;
      -webkit-mask-repeat: no-repeat;
      mask-repeat: no-repeat;
      -webkit-mask-composite: xor;
      mask-composite: exclude;
    `
  }

  const frame = (x: number, y: number, ox: number, oy: number): string =>
    `-webkit-mask-position: 0 0, ${x + ox}px ${y + oy}px; mask-position: 0 0, ${x + ox}px ${y + oy}px;`

  const build = (x: number, y: number, w: number, h: number): string => {
    const alpha = tick % 2 === 0 ? '1' : '0.999'
    return `
      html body.zone::before,
      html body.zone::after {
        ${maskRules(x, y, w, h, alpha)}
      }
      html body.zone .noise {
        ${maskRules(x + 60, y + 60, w, h, alpha)}
        animation: noise 0.8s steps(3) infinite, clear-zone-noise 0.8s steps(3) infinite;
      }
      @keyframes clear-zone-noise {
        0%, 100% { ${frame(x, y, 60, 60)} }
        33% { ${frame(x, y, 90, 40)} }
        66% { ${frame(x, y, 35, 95)} }
      }
    `
  }

  const clear = (): void => {
    key = ''
    if (style) style.textContent = ''
    if (body.classList.contains('zone')) {
      body.classList.remove('zone')
      void body.offsetHeight
    }
  }

  const step = (): void => {
    const el = document.querySelector<HTMLElement>(TARGET)

    if (el !== current) {
      current = el
      clear()
    }

    if (!el) {
      if (key !== '') clear()
    } else {
      const r = el.getBoundingClientRect()
      if (r.width < 1 || r.height < 1) {
        if (key !== '') clear()
      } else {
        const x = round(r.left)
        const y = round(r.top)
        const w = round(r.width)
        const h = round(r.height)
        const next = `${x}|${y}|${w}|${h}`
        if (next !== key) {
          key = next
          tick++
          body.style.setProperty('--zx', `${x}px`)
          body.style.setProperty('--zy', `${y}px`)
          body.style.setProperty('--zw', `${w}px`)
          body.style.setProperty('--zh', `${h}px`)
          if (style) style.textContent = build(x, y, w, h)
          void body.offsetHeight
          if (!body.classList.contains('zone')) body.classList.add('zone')
        }
      }
    }

    requestAnimationFrame(step)
  }

  const invalidate = (): void => {
    key = ''
  }

  document.addEventListener('load', invalidate, true)
  window.addEventListener('resize', invalidate)
  window.addEventListener('orientationchange', invalidate)
  window.addEventListener('pageshow', invalidate)
  window.addEventListener('hashchange', invalidate)

  requestAnimationFrame(step)
}
