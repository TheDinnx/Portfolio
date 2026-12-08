const paint = (frame: HTMLElement, img: HTMLImageElement): void => {
  if (!img.complete || !img.naturalWidth || frame.dataset.pal === img.src) return

  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 48
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
  const buckets = new Map<number, number[]>()

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue
    const key = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4)
    const sum = buckets.get(key) ?? [0, 0, 0, 0]
    sum[0] += data[i]
    sum[1] += data[i + 1]
    sum[2] += data[i + 2]
    sum[3] += 1
    buckets.set(key, sum)
  }

  const picked: number[][] = []
  for (const [r, g, b, n] of Array.from(buckets.values()).sort((x, y) => y[3] - x[3])) {
    const color = [r, g, b].map((v) => Math.round(v / n))
    const unique = picked.every((p) => Math.hypot(p[0] - color[0], p[1] - color[1], p[2] - color[2]) > 22)
    if (unique) picked.push(color)
    if (picked.length === 5) break
  }
  if (!picked.length) return

  picked.sort((x, y) => x[0] + x[1] + x[2] - (y[0] + y[1] + y[2]))
  for (let i = 0; i < 5; i++) {
    const color = picked[Math.min(i, picked.length - 1)]
    frame.style.setProperty(`--c${i + 1}`, `rgb(${color.join(' ')})`)
  }
  frame.dataset.pal = img.src
}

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
    const frame = document.querySelector<HTMLElement>('.pfp')
    const img = frame?.querySelector('img')
    if (!frame || !img) return hide()
    paint(frame, img)

    if (document.querySelector('.wp:not([hidden]), #find.on, .fxpop:not([hidden]), #win.off')) return hide()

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
