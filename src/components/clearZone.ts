const CSS = `
@property --fz-a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.pfp { border-color: transparent; box-shadow: none; }
.fz {
  position: absolute; z-index: 101; display: none; padding: 3px; pointer-events: none;
  background: conic-gradient(from var(--fz-a), #ff4d8d, #8fa0ff, #4de1ff, #4a3fa8, #ff4d8d);
  box-shadow: 0 0 14px rgba(255, 77, 141, .45), 0 0 28px rgba(77, 225, 255, .25);
  animation: fz-spin 5s linear infinite;
}
.fz img {
  display: block; width: 100%; height: 100%; object-fit: cover;
  background: #0b0a16; border: 2px solid #06040f;
}
.fz::after {
  content: ""; position: absolute; inset: -7px;
  --p: linear-gradient(#4de1ff, #4de1ff);
  --k: linear-gradient(#ff4d8d, #ff4d8d);
  background:
    var(--p) left top / 18px 2px, var(--p) left top / 2px 18px,
    var(--k) right top / 18px 2px, var(--k) right top / 2px 18px,
    var(--k) left bottom / 18px 2px, var(--k) left bottom / 2px 18px,
    var(--p) right bottom / 18px 2px, var(--p) right bottom / 2px 18px;
  background-repeat: no-repeat;
  animation: fz-lock 2.4s ease-in-out infinite;
}
@keyframes fz-spin { to { --fz-a: 360deg; } }
@keyframes fz-lock { 50% { inset: -10px; opacity: .65; } }
`

export function initClearZone(): void {
  const style = document.createElement('style')
  style.textContent = CSS
  document.head.appendChild(style)

  const box = document.createElement('div')
  const copy = document.createElement('img')
  box.className = 'fz'
  box.style.left = '0px'
  box.style.top = '0px'
  box.setAttribute('aria-hidden', 'true')
  copy.alt = ''
  box.appendChild(copy)
  document.body.appendChild(box)

  const hide = (): void => {
    box.style.display = 'none'
  }

  const place = (): void => {
    const frame = document.querySelector<HTMLElement>('.pfp')
    const img = frame?.querySelector('img')
    const covered = document.querySelector('#find.on, .fxpop:not([hidden]), #win.off')
    if (!frame || !img || covered) return hide()

    const r = frame.getBoundingClientRect()
    if (!r.width || !r.height) return hide()

    const src = img.currentSrc || img.src
    if (copy.src !== src) copy.src = src

    box.style.display = 'block'
    box.style.width = `${r.width}px`
    box.style.height = `${r.height}px`

    const now = box.getBoundingClientRect()
    const dx = r.left - now.left
    const dy = r.top - now.top
    if (Math.abs(dx) > 0.5) box.style.left = `${parseFloat(box.style.left) + dx}px`
    if (Math.abs(dy) > 0.5) box.style.top = `${parseFloat(box.style.top) + dy}px`

    const view = document.querySelector('#view')?.getBoundingClientRect()
    const cutTop = view ? view.top - r.top : 0
    const cutBottom = view ? r.bottom - view.bottom : 0
    box.style.clipPath =
      cutTop > 0 || cutBottom > 0
        ? `inset(${Math.max(cutTop, -30)}px -30px ${Math.max(cutBottom, -30)}px -30px)`
        : 'none'
  }

  const step = (): void => {
    place()
    requestAnimationFrame(step)
  }

  requestAnimationFrame(step)
}
