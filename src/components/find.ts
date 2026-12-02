import { all, byId } from '../utils'

export interface Find {
  open: () => void
  close: () => void
  isInput: (target: EventTarget | null) => boolean
  blur: () => void
}

export function initFind(view: HTMLElement, ensureSkills: () => void, hint: () => string): Find {
  const box = byId('find')
  const input = byId<HTMLInputElement>('fq')

  const filter = (q: string): void => {
    const needle = q.toLowerCase()
    for (const el of all<HTMLElement>('.item, .leaf, .topic', view)) {
      el.style.display = !needle || (el.dataset.s ?? '').includes(needle) ? '' : 'none'
    }
    for (const el of all<HTMLElement>('.node', view)) {
      el.classList.toggle('dim', needle !== '' && !(el.dataset.s ?? '').includes(needle))
    }
    for (const g of all<HTMLElement>('.group, .rgroup', view)) {
      const hit = all<HTMLElement>('.item, .leaf, .topic', g).some((el) => el.style.display !== 'none')
      g.style.display = needle && !hit ? 'none' : ''
      if (needle && hit && g.classList.contains('group')) g.classList.add('open')
    }
  }

  const open = (): void => {
    box.classList.add('on')
    input.placeholder = hint()
    input.value = ''
    input.focus()
  }

  const close = (): void => {
    box.classList.remove('on')
    filter('')
  }

  byId('fx').onclick = close
  input.addEventListener('input', () => {
    ensureSkills()
    input.placeholder = hint()
    filter(input.value)
  })

  return {
    open,
    close,
    isInput: (target) => target === input,
    blur: () => input.blur()
  }
}
