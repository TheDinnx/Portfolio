import { all } from '../utils'

export function setOpen(group: HTMLElement, value: boolean): void {
  group.classList.toggle('open', value)
  group.querySelector('.fh')?.setAttribute('aria-expanded', String(value))
}

export function bindGroups(root: HTMLElement): HTMLElement[] {
  const groups = all<HTMLElement>('.group', root)
  for (const g of groups) {
    const header = g.querySelector<HTMLElement>('.fh')
    if (header) header.onclick = () => setOpen(g, !g.classList.contains('open'))
  }
  return groups
}

export interface Dropdown {
  close: () => void
  isOpen: () => boolean
  destroy: () => void
}

export function bindDropdown(
  root: HTMLElement,
  buttonId: string,
  popId: string,
  labelId: string,
  onPick: (value: string) => void
): Dropdown | null {
  const button = root.querySelector<HTMLButtonElement>(`#${buttonId}`)
  const pop = root.querySelector<HTMLElement>(`#${popId}`)
  const label = root.querySelector<HTMLElement>(`#${labelId}`)
  if (!button || !pop || !label) return null

  const options = all<HTMLButtonElement>('.opt', pop)
  const close = (): void => {
    pop.hidden = true
  }

  button.onclick = (e) => {
    e.stopPropagation()
    pop.hidden = !pop.hidden
  }

  for (const o of options) {
    o.onclick = (e) => {
      e.stopPropagation()
      const value = o.dataset.v ?? ''
      for (const other of options) other.classList.toggle('on', other === o)
      label.textContent = o.textContent ?? value
      close()
      onPick(value)
    }
  }

  document.addEventListener('click', close)

  return {
    close,
    isOpen: () => !pop.hidden,
    destroy: () => document.removeEventListener('click', close)
  }
}
