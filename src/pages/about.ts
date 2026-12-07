import { ABOUT, BADGES, DONATE, PROFILE, QUOTE, SKILLS, SOCIALS, TERM } from '../data'
import { startTyper } from '../components/typer'
import type { Route, SkillType } from '../types'
import { esc } from '../utils'
import { visitDigits } from '../visits'
import { head } from './layout'

function socials(): string {
  return SOCIALS.map((s) =>
    s.copy
      ? `<button class="bd ${s.cls}" type="button" data-copy="${esc(s.copy)}" data-label="${s.label}" title="${esc(s.copy)}">${s.label}</button>`
      : `<a class="bd ${s.cls}" href="${esc(s.href ?? '#')}" target="_blank" rel="noopener">${s.label}</a>`
  ).join('')
}

function badges(): string {
  return BADGES.map(([cls, label]) => `<span class="bd ${cls}">${label}</span>`).join('')
}

function skillsOf(type: SkillType): string {
  const items = SKILLS.find((s) => s.type === type)?.items ?? []
  return esc(items.slice(0, 8).join(', ') + (items.length > 8 ? ', ...' : ''))
}

function donation(): string {
  const d = DONATE
  const has = d.number.trim() !== ''
  const shown = has ? d.number.replace(/\d/g, '-') : 'coming soon'
  const copy = has
    ? `<button class="copy" type="button" data-copy="${esc(d.number)}" data-label="Copy">Copy</button>`
    : ''
  return `<h2>Support the node</h2><div class="donate"><p>${esc(d.text)}</p><div class="kv"><b>method</b><span>${esc(d.method)}</span><b>card no.</b><span><span class="card">${shown}</span>${copy}</span></div></div>`
}

function rows(): string {
  const p = PROFILE
  const entries: Array<[string, string]> = [
    ['name', esc(p.name)],
    ['role', esc(p.role)],
    ['location', esc(p.location)],
    ['front-end', skillsOf('frontend')],
    ['languages', skillsOf('languages')],
    ['back-end', skillsOf('backend')],
    ['databases', skillsOf('databases')],
    ['devops', skillsOf('devops')],
    ['tools', skillsOf('tools')],
    ['network', skillsOf('network')],
    ['status', esc(p.openToWork)]
  ]
  return entries.map(([k, v]) => `<b>${k}</b><span>${v}</span>`).join('')
}

function render(): string {
  const p = PROFILE
  const paragraphs = ABOUT.map((t) => `<p>${esc(t)}</p>`).join('')
  return (
    head('About me', 'hello, you reached a small node on the wired.') +
    `<div class="term"><span>${p.handle}@wired:~$</span> <span id="typed"></span><i class="cur"></i></div><hr><div class="about"><div><div class="pfp"><img src="/assets/observer.webp" width="704" height="528" decoding="async" alt="${esc(p.name)}'s profile picture"></div><div class="cap">${esc(p.name)}</div></div><div class="abt">${paragraphs}<blockquote>${esc(QUOTE)}</blockquote><div class="kv">${rows()}</div><h2>Find me elsewhere</h2><div class="badges">${socials()}</div><div class="mail">email: <a href="mailto:${esc(p.email)}">${esc(p.email)}</a></div>${donation()}</div></div><hr style="margin:26px 0 14px;border-top-color:#3b3590"><div class="stats"><div class="proud">this page proudly displays:</div><div>you are visitor <span class="digits" id="dg">${visitDigits()}</span></div><div class="badges" style="margin-top:11px">${badges()}</div><div class="keys2">keys: <kbd>1</kbd> about <kbd>2</kbd> projects <kbd>3</kbd> experience <kbd>4</kbd> skills <kbd>5</kbd> tutorials <kbd>6</kbd> roadmaps <kbd>7</kbd> resources <kbd>/</kbd> find <kbd>m</kbd> music <kbd>c</kbd> crt</div></div>`
  )
}

function mount(root: HTMLElement): () => void {
  const typed = root.querySelector<HTMLElement>('#typed')
  const stop = typed ? startTyper(typed, TERM) : () => {}
  const timers: number[] = []

  root.querySelectorAll<HTMLButtonElement>('button[data-copy]').forEach((btn) => {
    btn.onclick = () => {
      navigator.clipboard?.writeText(btn.dataset.copy ?? '').catch(() => {})
      btn.textContent = 'COPIED'
      timers.push(
        window.setTimeout(() => {
          btn.textContent = btn.dataset.label ?? ''
        }, 1200)
      )
    }
  })

  return () => {
    stop()
    timers.forEach((t) => window.clearTimeout(t))
  }
}

export const aboutRoute: Route = {
  id: 'about',
  hash: 'about',
  name: 'about me',
  render,
  mount
}
