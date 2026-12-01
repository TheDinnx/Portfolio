import { all, byId } from '../utils'

export function initFx(): void {
  const popup = byId('fxp')
  const inputs = all<HTMLInputElement>('input', popup)
  const master = byId('fxoff')

  const apply = (): void => {
    for (const c of inputs) {
      document.body.classList.toggle(`fx-no-${c.dataset.f}`, !c.checked)
    }
    master.textContent = inputs.some((c) => c.checked) ? 'all off' : 'all on'
  }

  for (const c of inputs) c.onchange = apply

  byId('fxb').onclick = (e) => {
    e.stopPropagation()
    popup.hidden = !popup.hidden
  }
  popup.onclick = (e) => e.stopPropagation()
  document.addEventListener('click', () => {
    popup.hidden = true
  })
  master.onclick = () => {
    const turnOn = !inputs.some((c) => c.checked)
    for (const c of inputs) c.checked = turnOn
    apply()
  }
  apply()
}

export function toggleCrt(): void {
  document.body.classList.toggle('crt')
}
