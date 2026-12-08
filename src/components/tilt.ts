const CARD = '.rcard, .donate, .about .abt > .kv'

export function initTilt(): void {
  let active: HTMLElement | null = null

  const reset = (): void => {
    if (active) active.style.transform = ''
    active = null
  }

  document.addEventListener('pointermove', (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(CARD) ?? null
    if (card !== active) reset()
    if (!card) return
    active = card
    const r = card.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    const tilt = r.width > 560 ? 7 : 14
    card.style.transform = `perspective(500px) rotateX(${-y * tilt}deg) rotateY(${x * tilt}deg)`
  })

  document.documentElement.addEventListener('pointerleave', reset)
}
