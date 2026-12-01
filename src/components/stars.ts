import { byId } from '../utils'

type Star = [x: number, y: number, size: number, phase: number]

export function initStars(): void {
  const canvas = byId<HTMLCanvasElement>('stars')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  let stars: Star[] = []

  const resize = (): void => {
    canvas.width = innerWidth
    canvas.height = innerHeight
    stars = []
    for (let i = 0; i < 160; i++) {
      stars.push([
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        Math.random() * 1.6 + 0.4,
        Math.random() * 6
      ])
    }
  }

  const draw = (t: number): void => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const s of stars) {
      s[1] = (s[1] + s[2] * 0.15) % canvas.height
      ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t / 900 + s[3])
      ctx.fillStyle = s[3] > 3 ? '#a77bff' : '#ffffff'
      ctx.fillRect(s[0], s[1], s[2], s[2])
    }
    requestAnimationFrame(draw)
  }

  resize()
  addEventListener('resize', resize)
  requestAnimationFrame(draw)
}

export function initBackgroundScale(): void {
  const apply = (): void => {
    document.documentElement.style.setProperty('--s', Math.max(1, innerWidth / 1920).toFixed(2))
  }
  apply()
  addEventListener('resize', apply)
}
