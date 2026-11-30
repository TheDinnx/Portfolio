import { byId, pad } from '../utils'

export function initClock(): void {
  const clk = byId('clk')
  const sp = byId('sp')

  const tick = (): void => {
    const d = new Date()
    const h = d.getHours()
    clk.textContent = `${h % 12 || 12}:${pad(d.getMinutes(), 2)} ${h < 12 ? 'AM' : 'PM'}`
  }
  tick()
  setInterval(tick, 10000)

  const start = Date.now()
  setInterval(() => {
    const q = Math.floor((Date.now() - start) / 1000)
    sp.textContent = `${Math.floor(q / 3600)}:${pad(Math.floor(q / 60) % 60, 2)}:${pad(q % 60, 2)}`
  }, 1000)
}
