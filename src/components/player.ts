import { initWiredPlayer } from './wiredPlayer'
import type { Track } from '../types'
import { byId, esc } from '../utils'

export interface Player {
  toggle: () => void
  stop: () => void
}

const GESTURES = ['pointerdown', 'pointerup', 'keydown', 'touchend'] as const

function has(value?: string): value is string {
  const v = value?.trim()
  return !!v && v !== '-'
}

const pauseIcon = 'M6 4h4v16H6zM14 4h4v16h-4z'
const playIcon = 'M7 4v16l13-8z'

export function initPlayer(playlist: Track[], startIndex: number, autoplay = true): Player {
  const playBtn = byId<HTMLButtonElement>('play')
  const label = playBtn.querySelector<HTMLSpanElement>('span')!
  const icon = playBtn.querySelector<SVGPathElement>('svg path')!
  const np = byId('np')
  const eq = byId('eq')
  const songs = byId('sgs')
  const audio = new Audio()
  audio.preload = 'auto'
  initWiredPlayer(audio)

  let index = startIndex
  let playing = false
  let armed = false

  const setPlaying = (value: boolean): void => {
    playing = value
    label.textContent = value ? 'Pause' : 'Play'
    icon.setAttribute('d', value ? pauseIcon : playIcon)
    eq.classList.toggle('on', value)
  }

  const renderLabel = (): void => {
    const t = playlist[index]
    const parts = [`now playing: <b>${esc(t.title)}</b>`]
    if (has(t.artist)) parts.push(esc(t.artist))
    if (has(t.credits)) parts.push(`credits: <a href="#" style="color:#1a1aa0">${esc(t.credits)}</a>`)
    np.innerHTML = parts.join(' \u00b7 ')
    Array.from(songs.children).forEach((b, k) => b.classList.toggle('on', k === index))
  }

  const onGesture = (e: Event): void => {
    if (e instanceof KeyboardEvent && e.key === 'm') return
    if (e.target instanceof Element && e.target.closest('#play')) return
    disarm()
    if (audio.muted) {
      audio.currentTime = 0
      audio.muted = false
      if (audio.paused) play()
    } else {
      play()
    }
  }

  const arm = (): void => {
    if (armed) return
    armed = true
    GESTURES.forEach((g) => document.addEventListener(g, onGesture, { passive: true }))
  }

  const disarm = (): void => {
    if (!armed) return
    armed = false
    GESTURES.forEach((g) => document.removeEventListener(g, onGesture))
  }

  const wake = (): void => {
    disarm()
    if (audio.muted) audio.currentTime = 0
    audio.muted = false
  }

  const play = (fallbackMuted = false): void => {
    const p = audio.play()
    setPlaying(true)
    p?.catch(() => {
      if (!fallbackMuted) {
        setPlaying(false)
        arm()
        return
      }
      audio.muted = true
      const q = audio.play()
      arm()
      q?.catch(() => {
        audio.muted = false
        setPlaying(false)
      })
    })
  }

  const load = (i: number): void => {
    index = (i + playlist.length) % playlist.length
    renderLabel()
    audio.src = playlist[index].src
    if (playing) play()
  }

  const toggle = (): void => {
    if (audio.muted && playing) {
      wake()
      return
    }
    wake()
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      play()
    }
  }

  const stop = (): void => {
    wake()
    audio.pause()
    setPlaying(false)
  }

  playlist.forEach((t, i) => {
    const b = document.createElement('button')
    b.className = 'sg'
    b.textContent = t.title
    b.onclick = () => {
      wake()
      load(i)
      play()
    }
    songs.appendChild(b)
  })

  np.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('a')) e.preventDefault()
  })

  audio.onended = () => {
    if (!audio.ended) return
    const done = playlist.findIndex((t) => audio.src.endsWith(encodeURI(t.src)))
    load((done < 0 ? index : done) + 1)
    play()
  }
  playBtn.onclick = toggle
  byId('next').onclick = () => {
    wake()
    load(index + 1)
  }
  byId('prev').onclick = () => {
    wake()
    load(index - 1)
  }

  setPlaying(false)
  load(index)
  if (autoplay) play(true)

  return { toggle, stop }
}
