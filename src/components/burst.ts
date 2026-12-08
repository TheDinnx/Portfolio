const PAL = ['#ffffff', '#ffffff', '#cfd0f4', '#cfd0f4', '#9d8cff', '#4de1ff', '#ff4d8d']

interface Dot {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  born: number
  life: number
  color: string
  phase: number
}

function flash(el: HTMLElement): void {
  el.classList.remove('cb-hit')
  void el.offsetWidth
  el.classList.add('cb-hit')
  window.setTimeout(() => el.classList.remove('cb-hit'), 380)
}

function spawn(x: number, y: number, now: number): Dot[] {
  const out: Dot[] = []
  const n = 16 + Math.floor(Math.random() * 6)
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2
    const d = Math.random() * 16
    const v = 0.25 + Math.random() * 1.1
    out.push({
      x: x + Math.cos(a) * d,
      y: y + Math.sin(a) * d,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 0.15,
      r: 0.9 + Math.random() * 1.7,
      born: now,
      life: 450 + Math.random() * 550,
      color: PAL[Math.floor(Math.random() * PAL.length)],
      phase: Math.random() * 6.28
    })
  }
  return out
}

export function initBurst(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const canvas = document.createElement('canvas')
  canvas.className = 'cfx'
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dots: Dot[] = []
  let w = 0
  let h = 0
  let running = false

  const fit = (): void => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = Math.round(canvas.getBoundingClientRect().width)
    h = Math.round(canvas.getBoundingClientRect().height)
    canvas.width = Math.floor(w * dpr)
    canvas.height = Math.floor(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  fit()
  window.addEventListener('resize', fit)

  const frame = (now: number): void => {
    ctx.clearRect(0, 0, w, h)
    for (let i = dots.length - 1; i >= 0; i--) {
      const d = dots[i]
      const age = (now - d.born) / d.life
      if (age >= 1) {
        dots.splice(i, 1)
        continue
      }
      d.x += d.vx
      d.y += d.vy
      d.vx *= 0.97
      d.vy *= 0.97
      const twinkle = 0.55 + 0.45 * Math.sin(now / 60 + d.phase)
      ctx.globalAlpha = Math.max(0, (1 - age) * twinkle)
      ctx.fillStyle = d.color
      ctx.shadowColor = d.color
      ctx.shadowBlur = 6
      ctx.beginPath()
      ctx.arc(d.x, d.y, d.r * (1 - age * 0.4), 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    ctx.shadowBlur = 0
    if (dots.length) requestAnimationFrame(frame)
    else running = false
  }

  document.addEventListener(
    'pointerdown',
    (e: PointerEvent) => {
      if (e.button !== 0) return
      const box = canvas.getBoundingClientRect()
      if (Math.round(box.width) !== w || Math.round(box.height) !== h) fit()
      dots.push(...spawn(e.clientX - box.left, e.clientY - box.top, performance.now()))
      if (dots.length > 160) dots.splice(0, dots.length - 160)
      if (!running) {
        running = true
        requestAnimationFrame(frame)
      }
      const el = e.target as HTMLElement | null
      const block = el?.closest<HTMLElement>(
        'p, li, h1, h2, h3, h4, b, small, .sleaf, .kv span, .kv b, img, label, blockquote, .cap, .np, .loc, .title, .menu span, .status span'
      )
      if (block) flash(block)
    },
    { passive: true }
  )
}
