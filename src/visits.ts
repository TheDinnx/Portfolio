import { pad } from './utils'

const storageKey = 'visitCount'
const sessionKey = 'visitCounted'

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

function counted(): boolean {
  try {
    return sessionStorage.getItem(sessionKey) === '1'
  } catch {
    return false
  }
}

function markCounted(): void {
  try {
    sessionStorage.setItem(sessionKey, '1')
  } catch {
    return
  }
}

let current = readStored() || 1

export function visitLabel(): string {
  return `visits #${pad(current, 4)}`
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
  const first = !counted()
  try {
    const res = await fetch('/api/visits', { method: first ? 'POST' : 'GET', cache: 'no-store' })
    if (!res.ok) return
    const data = (await res.json()) as { count?: number }
    if (typeof data.count !== 'number' || data.count < 1) return
    if (first) markCounted()
    current = data.count
    store(current)
    paint()
  } catch {
    return
  }
}
