import { pad } from './utils'

function readVisits(): number {
  try {
    const next = (parseInt(localStorage.getItem('visits') ?? '', 10) || 0) + 1
    localStorage.setItem('visits', String(next))
    return next
  } catch {
    return 1
  }
}

export const visits = readVisits()

export function visitLabel(): string {
  return `your visit #${pad(visits, 4)}`
}

export function visitDigits(): string {
  return pad(visits, 5)
    .split('')
    .map((d) => `<i>${d}</i>`)
    .join('')
}
