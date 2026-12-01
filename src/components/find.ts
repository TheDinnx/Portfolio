import { all, byId } from '../utils'

export interface Find {
  open: () => void
  close: () => void
  isInput: (target: EventTarget | null) => boolean
  blur: () => void
}

export function initFind(view: HTMLElement, ensureSkills: () => void): Find {
  const box = byId('find')
  const input = byId<HTMLInputElement>('fq')

  const filter = (q: string): void => {
    const needle = q.toLowerCase()
    for (const el of all<HTMLElement>('.item, .node', view)) {
      el.style.display = !needle || (el.dataset.s ?? '').includes(needle) ? '' : 'none'
    }
  }

  const open = (): void => {
    box.classList.add('on')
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
    filter(input.value)
  })

  return {
    open,
    close,
    isInput: (target) => target === input,
    blur: () => input.blur()
  }
}
