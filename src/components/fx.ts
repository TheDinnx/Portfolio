import { all, byId } from '../utils'

export function initFx(): void {
  const popup = byId('fxp')
  const inputs = all<HTMLInputElement>('input', popup)

  const apply = (): void => {
    for (const c of inputs) {
      document.body.classList.toggle(`fx-no-${c.dataset.f}`, !c.checked)
    }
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
  byId('fxoff').onclick = () => {
    for (const c of inputs) c.checked = false
    apply()
  }
}

export function toggleCrt(): void {
  document.body.classList.toggle('crt')
}
