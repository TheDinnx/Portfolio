import { byId } from '../utils'

export interface DocStatus {
  set: (text: string) => void
}

export function initStatusLink(): DocStatus {
  const el = byId('st')
  let base = el.textContent ?? 'Document: Done'
  let hovering = false

  const linkOf = (t: EventTarget | null): HTMLAnchorElement | null =>
    t instanceof Element ? t.closest<HTMLAnchorElement>('a[href]') : null

  document.addEventListener('mouseover', (e) => {
    const a = linkOf(e.target)
    if (!a) return
    hovering = true
    el.textContent = a.href
    el.title = a.href
  })

  document.addEventListener('mouseout', (e) => {
    const a = linkOf(e.target)
    if (!a) return
    const to = linkOf((e as MouseEvent).relatedTarget)
    if (to) return
    hovering = false
    el.textContent = base
    el.removeAttribute('title')
  })

  document.addEventListener('focusin', (e) => {
    const a = linkOf(e.target)
    if (!a) return
    hovering = true
    el.textContent = a.href
  })

  document.addEventListener('focusout', (e) => {
    if (!linkOf(e.target)) return
    hovering = false
    el.textContent = base
  })

  return {
    set: (text) => {
      base = text
      if (!hovering) el.textContent = text
    }
  }
}
