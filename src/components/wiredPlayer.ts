const time = (s: number): string =>
  Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00'

export function initWiredPlayer(audio: HTMLAudioElement): void {
  const box = document.createElement('div')
  box.className = 'wp'
  box.hidden = true
  box.innerHTML = `<div class="title"><span class="wp-ttl"></span><span class="wb"><button data-a="close" aria-label="close">x</button></span></div>
<b class="wp-name"></b><small class="wp-by"></small><canvas width="512" height="180"></canvas>
<div class="wp-row"><span class="wp-now">0:00</span><input class="wp-seek" type="range" min="0" max="1000" value="0"><span class="wp-len">0:00</span></div>
<div class="wp-row wp-mid"><button class="pb" data-a="prev"><svg viewBox="0 0 24 24"><path d="M5 4h3v16H5zM20 4v16L9 12z"/></svg></button><button class="pb" data-a="play"></button><button class="pb" data-a="next"><svg viewBox="0 0 24 24"><path d="M19 4h-3v16h3zM4 4v16l11-8z"/></svg></button></div>
<div class="wp-row wp-mid">VOL<input class="wp-vol" type="range" min="0" max="100" value="100"><span class="wp-num">100</span></div>
<div class="wp-songs"></div>`
  document.body.appendChild(box)

  const loops = [document.createElement('button'), document.createElement('button')]
  for (const btn of loops) {
    btn.className = 'pb loop'
    btn.title = 'loop'
    btn.setAttribute('aria-label', 'loop')
    btn.setAttribute('aria-pressed', 'false')
    btn.innerHTML =
      '<svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4M3 11V9a2 2 0 0 1 2-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 0 1-2 2H3"/></svg>'
    btn.onclick = () => {
      audio.loop = !audio.loop
      for (const b of loops) {
        b.classList.toggle('on', audio.loop)
        b.setAttribute('aria-pressed', String(audio.loop))
      }
    }
  }
  document.getElementById('next')?.after(loops[0])
  box.querySelector('[data-a="next"]')?.after(loops[1])

  const bar = box.querySelector<HTMLElement>('.title')!
  bar.onpointerdown = (down: PointerEvent) => {
    if ((down.target as HTMLElement).closest('button')) return
    const start = box.getBoundingClientRect()
    const dx = down.clientX - start.left
    const dy = down.clientY - start.top
    bar.setPointerCapture(down.pointerId)
    bar.onpointermove = (e: PointerEvent) => {
      box.style.translate = 'none'
      box.style.left = `${Math.min(Math.max(0, e.clientX - dx), Math.max(0, window.innerWidth - box.offsetWidth))}px`
      box.style.top = `${Math.min(Math.max(0, e.clientY - dy), Math.max(0, window.innerHeight - 40))}px`
    }
    bar.onpointerup = bar.onpointercancel = () => {
      bar.onpointermove = null
    }
  }

  const q = <T extends HTMLElement>(s: string): T => box.querySelector<T>(s)!
  const canvas = q<HTMLCanvasElement>('canvas')
  const g = canvas.getContext('2d')!
  const seek = q<HTMLInputElement>('.wp-seek')
  const vol = q<HTMLInputElement>('.wp-vol')
  const peaks = new Array<number>(64).fill(0)
  let analyser: AnalyserNode | null = null
  let ac: AudioContext | null = null

  const connect = (): void => {
    if (!ac) ac = new AudioContext()
    const context = ac
    void context.resume().then(() => {
      if (analyser || context.state !== 'running') return
      analyser = context.createAnalyser()
      analyser.fftSize = 256
      context.createMediaElementSource(audio).connect(analyser)
      analyser.connect(context.destination)
    })
  }

  const songs = (): HTMLButtonElement[] => Array.from(document.querySelectorAll<HTMLButtonElement>('#sgs button'))

  const draw = (): void => {
    if (box.hidden) return
    const data = new Uint8Array(128)
    analyser?.getByteFrequencyData(data)
    g.clearRect(0, 0, 512, 180)
    for (let i = 0; i < 64; i++) {
      const h = audio.paused ? 8 : Math.max(8, (data[i] / 255) * 172)
      peaks[i] = Math.max(h, peaks[i] - 1.2)
      for (let y = 0; y < h; y += 4) {
        g.fillStyle = `hsl(${120 - (y / 172) * 120} 90% 45%)`
        g.fillRect(i * 8, 177 - y, 7, 3)
      }
      g.fillStyle = '#bbb'
      g.fillRect(i * 8, 176 - peaks[i], 7, 2)
    }
    const current = songs().findIndex((b) => b.classList.contains('on'))
    const name = songs()[current]?.textContent ?? ''
    const by = document.querySelector('#np')?.textContent?.split(' \u00b7 ').slice(1).join(' \u00b7 ') ?? ''
    q('.wp-ttl').textContent = `Wired Player - ${name}`
    q('.wp-name').textContent = name
    q('.wp-by').textContent = by
    q('.wp-now').textContent = time(audio.currentTime)
    q('.wp-len').textContent = time(audio.duration)
    const btn = q('[data-a="play"]')
    const state = audio.paused ? 'play' : 'pause'
    if (btn.dataset.state !== state) {
      btn.dataset.state = state
      btn.innerHTML = audio.paused ? '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'
    }
    if (audio.duration) seek.value = String((audio.currentTime / audio.duration) * 1000)
    Array.from(q('.wp-songs').children).forEach((b, i) => b.classList.toggle('on', i === current))
    for (const r of [seek, vol]) r.style.setProperty('--p', `${(Number(r.value) / Number(r.max)) * 100}%`)
    requestAnimationFrame(draw)
  }

  const open = document.createElement('button')
  open.className = 'pb'
  open.textContent = 'Player'
  open.onclick = () => {
    box.hidden = false
    const list = q('.wp-songs')
    list.replaceChildren(
      ...songs().map((song) => {
        const b = document.createElement('button')
        b.className = 'sg'
        b.textContent = song.textContent
        b.onclick = () => song.click()
        return b
      })
    )
    connect()
    draw()
  }
  document.querySelector('.player')?.appendChild(open)

  q('[data-a="close"]').onclick = () => {
    box.hidden = true
  }
  for (const id of ['prev', 'play', 'next']) {
    q(`[data-a="${id}"]`).onclick = () => document.getElementById(id)?.click()
  }
  seek.oninput = () => {
    if (audio.duration) audio.currentTime = (Number(seek.value) / 1000) * audio.duration
  }
  vol.oninput = () => {
    audio.volume = Number(vol.value) / 100
    q('.wp-num').textContent = vol.value
  }
}
