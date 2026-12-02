import { byId, pad } from '../utils'

export function initClock(): void {
  const clk = byId('clk')

  const tick = (): void => {
    const d = new Date()
    const h = d.getHours()
    clk.textContent = `${h % 12 || 12}:${pad(d.getMinutes(), 2)} ${h < 12 ? 'AM' : 'PM'}`
  }
  tick()
  setInterval(tick, 10000)
}
