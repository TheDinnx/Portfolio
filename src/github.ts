import { PROFILE } from './data'
import type { Activity, ActivityDay, Repo } from './types'

interface Stored<T> {
  t: number
  etag?: string
  data: T
}

interface ApiRepo {
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  topics?: string[]
  pushed_at: string
  fork: boolean
}

interface ApiActivity {
  total?: Record<string, number>
  contributions?: ActivityDay[]
}

const REPOS_KEY = 'gh:repos:v1'
const ACTIVITY_KEY = 'gh:activity:v1'
const REPOS_TTL = 2 * 60 * 1000
const ACTIVITY_TTL = 60 * 60 * 1000

function read<T>(key: string): Stored<T> | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as Stored<T>) : null
  } catch {
    return null
  }
}

function write<T>(key: string, value: Stored<T>): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export function cachedRepos(): Repo[] | null {
  return read<Repo[]>(REPOS_KEY)?.data ?? null
}

export function cachedActivity(): Activity | null {
  return read<Activity>(ACTIVITY_KEY)?.data ?? null
}

export async function loadRepos(force = false): Promise<Repo[]> {
  const stored = read<Repo[]>(REPOS_KEY)
  if (stored && !force && Date.now() - stored.t < REPOS_TTL) return stored.data

  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' }
  if (stored?.etag) headers['If-None-Match'] = stored.etag

  const res = await fetch(
    `https://api.github.com/users/${PROFILE.githubUser}/repos?per_page=100&sort=pushed&type=owner`,
    { headers }
  )

  if (res.status === 304 && stored) {
    write(REPOS_KEY, { ...stored, t: Date.now() })
    return stored.data
  }
  if (!res.ok) {
    if (stored) return stored.data
    throw new Error(`github ${res.status}`)
  }

  const raw = (await res.json()) as ApiRepo[]
  const data: Repo[] = raw
    .filter((r) => !r.fork)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      language: r.language,
      stars: r.stargazers_count,
      topics: r.topics ?? [],
      pushed: r.pushed_at
    }))

  write(REPOS_KEY, { t: Date.now(), etag: res.headers.get('ETag') ?? undefined, data })
  return data
}

export async function loadActivity(): Promise<Activity> {
  const stored = read<Activity>(ACTIVITY_KEY)
  if (stored && Date.now() - stored.t < ACTIVITY_TTL) return stored.data

  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUser}?y=last`
  )
  if (!res.ok) {
    if (stored) return stored.data
    throw new Error(`activity ${res.status}`)
  }

  const json = (await res.json()) as ApiActivity
  const days = json.contributions ?? []
  const total = json.total?.lastYear ?? days.reduce((n, d) => n + d.count, 0)
  const data: Activity = { total, days }

  write(ACTIVITY_KEY, { t: Date.now(), data })
  return data
}
