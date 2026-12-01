import { pad } from './utils'

const storageKey = 'visitorNo'

function readStored(): number {
  try {
    return parseInt(localStorage.getItem(storageKey) ?? '', 10) || 0
  } catch {
    return 0
  }
}

function store(value: number): void {
  try {
    localStorage.setItem(storageKey, String(value))
  } catch {
    return
  }
}

let current = readStored() || 1

export function visitLabel(): string {
  return `your visit #${pad(current, 4)}`
}

export function visitDigits(): string {
  return pad(current, 5)
    .split('')
    .map((d) => `<i>${d}</i>`)
    .join('')
}

function paint(): void {
  const label = document.getElementById('vis')
  if (label) label.textContent = visitLabel()
  const digits = document.getElementById('dg')
  if (digits) digits.innerHTML = visitDigits()
}

export async function initVisits(): Promise<void> {
  const saved = readStored()
  if (saved > 0) {
    current = saved
    paint()
    return
  }
  try {
    const res = await fetch('/api/visits', { method: 'POST' })
    if (!res.ok) return
    const data = (await res.json()) as { count?: number }
    if (typeof data.count !== 'number' || data.count < 1) return
    current = data.count
    store(current)
    paint()
  } catch {
    return
  }
}
