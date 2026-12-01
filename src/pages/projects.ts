import { PROJECTS } from '../data'
import { cachedActivity, cachedRepos, loadActivity, loadRepos } from '../github'
import type { Activity, ListItem, Repo, Route } from '../types'
import { head, list } from './layout'

const SYNC_MS = 5 * 60 * 1000

function repoItems(repos: Repo[]): ListItem[] {
  return repos.map((r) => ({
    title: r.name,
    description: r.description ?? 'no description yet',
    meta: [r.language, r.stars ? `\u2605 ${r.stars}` : '', `updated ${r.pushed.slice(0, 10)}`]
      .filter(Boolean)
      .join(' \u00b7 '),
    href: r.url,
    topics: r.topics
  }))
}

function fallbackItems(): ListItem[] {
  return PROJECTS.map((p) => ({
    title: p.title,
    description: p.description,
    meta: p.tags.join(' \u00b7 '),
    href: p.link
  }))
}

function reposHtml(repos: Repo[] | null): string {
  if (!repos) return '<div class="gh-note">loading repositories...</div>'
  if (!repos.length) return '<div class="gh-note">no public repositories yet</div>'
  return list(repoItems(repos))
}

function activityHtml(a: Activity | null): string {
  if (!a) return '<div class="gh-note">loading activity...</div>'
  const first = a.days[0]
  const pad = first ? new Date(`${first.date}T00:00:00Z`).getUTCDay() : 0
  const blanks = '<i class="gd e"></i>'.repeat(pad)
  const cells = a.days
    .map((d) => `<i class="gd l${d.level}" title="${d.count} contributions on ${d.date}"></i>`)
    .join('')
  const legend = [0, 1, 2, 3, 4].map((l) => `<i class="gd l${l}"></i>`).join('')
  return `<p class="gh-sum"><b>${a.total.toLocaleString()}</b> contributions in the last year</p><div class="gh-scroll"><div class="gh-graph">${blanks}${cells}</div></div><div class="gh-legend">less ${legend} more</div>`
}

function render(): string {
  return (
    head('Projects', 'everything i push to github, pulled live.') +
    `<h2>Activity</h2><div id="gh-activity">${activityHtml(cachedActivity())}</div><h2>Repositories</h2><div id="gh-repos">${reposHtml(cachedRepos())}</div>`
  )
}

function mount(root: HTMLElement): () => void {
  const activity = root.querySelector<HTMLElement>('#gh-activity')
  const repos = root.querySelector<HTMLElement>('#gh-repos')
  let alive = true

  const scrollGraph = (): void => {
    const sc = root.querySelector<HTMLElement>('.gh-scroll')
    if (sc) sc.scrollLeft = sc.scrollWidth
  }

  const paintActivity = (a: Activity): void => {
    if (!alive || !activity) return
    activity.innerHTML = activityHtml(a)
    scrollGraph()
  }

  const paintRepos = (r: Repo[]): void => {
    if (!alive || !repos) return
    repos.innerHTML = reposHtml(r)
  }

  scrollGraph()

  loadActivity()
    .then(paintActivity)
    .catch(() => {
      if (alive && activity && !cachedActivity()) {
        activity.innerHTML = '<div class="gh-note">activity is unavailable right now</div>'
      }
    })

  loadRepos()
    .then(paintRepos)
    .catch(() => {
      if (alive && repos && !cachedRepos()) repos.innerHTML = list(fallbackItems())
    })

  const timer = window.setInterval(() => {
    loadRepos(true).then(paintRepos).catch(() => {})
  }, SYNC_MS)

  return () => {
    alive = false
    window.clearInterval(timer)
  }
}

export const projectsRoute: Route = {
  id: 'projects',
  hash: 'projects',
  name: 'projects',
  render,
  mount
}
