const TARGET = '.pfp'
const STYLE_ID = 'clear-zone-style'
const STATIC_ID = 'clear-zone-static'

export function initClearZone(): void {
  const body = document.body

  let staticStyle = document.getElementById(STATIC_ID) as HTMLStyleElement | null
  if (!staticStyle) {
    staticStyle = document.createElement('style')
    staticStyle.id = STATIC_ID
    staticStyle.textContent = `
      @keyframes clear-zone-grain {
        0%, 100% { background-position: 0 0; }
        33% { background-position: -30px 20px; }
        66% { background-position: 25px -35px; }
      }
    `
    document.head.appendChild(staticStyle)
  }

  let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null
  if (!style) {
    style = document.createElement('style')
    style.id = STYLE_ID
    document.head.appendChild(style)
  }

  let key = ''
  let current: HTMLElement | null = null

  const round = (n: number): number => Math.round(n * 100) / 100

  const maskRules = (px: number, py: number, w: number, h: number): string => {
    const layer = 'linear-gradient(#000, #000)'
    return `
      -webkit-mask-image: ${layer}, ${layer};
      mask-image: ${layer}, ${layer};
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

  const build = (x: number, y: number, w: number, h: number): string => `
    html body.zone::before,
    html body.zone::after {
      ${maskRules(x, y, w, h)}
    }
    html body.zone .noise {
      ${maskRules(x + 60, y + 60, w, h)}
      transform: none;
      animation: clear-zone-grain 0.8s steps(3) infinite;
    }
  `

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
