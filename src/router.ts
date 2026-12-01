import type { Route } from './types'

interface HistoryState {
  idx: number
}

type RenderHook = (route: Route, index: number) => void

export class Router {
  private idx = 0
  private max = 0
  private current = 0
  private cleanup: (() => void) | void = undefined

  constructor(
    private readonly routes: Route[],
    private readonly view: HTMLElement,
    private readonly onRender: RenderHook
  ) {}

  get canBack(): boolean {
    return this.idx > 0
  }

  get canForward(): boolean {
    return this.idx < this.max
  }

  get index(): number {
    return this.current
  }

  start(): void {
    window.addEventListener('popstate', (e: PopStateEvent) => {
      const state = e.state as HistoryState | null
      this.idx = state?.idx ?? 0
      this.max = Math.max(this.max, this.idx)
      this.show(this.resolve(location.hash))
    })
    const state = history.state as HistoryState | null
    this.idx = state?.idx ?? 0
    this.max = this.idx
    const i = this.resolve(location.hash)
    history.replaceState({ idx: this.idx } satisfies HistoryState, '', `#${this.routes[i].hash}`)
    this.show(i)
  }

  navigate(hash: string): void {
    const i = this.resolve(hash)
    this.idx += 1
    this.max = this.idx
    history.pushState({ idx: this.idx } satisfies HistoryState, '', `#${this.routes[i].hash}`)
    this.show(i)
  }

  open(index: number): void {
    this.navigate(this.routes[index].hash)
  }

  reload(): void {
    this.show(this.current)
  }

  back(): void {
    history.back()
  }

  forward(): void {
    history.forward()
  }

  private resolve(hash: string): number {
    const clean = hash.replace(/^#\/?/, '')
    const i = this.routes.findIndex((r) => r.hash === clean)
    return i === -1 ? 0 : i
  }

  private show(i: number): void {
    this.cleanup?.()
    this.current = i
    const route = this.routes[i]
    this.view.innerHTML = route.render()
    this.cleanup = route.mount?.(this.view)
    this.onRender(route, i)
    window.scrollTo(0, 0)
    document.body.scrollTop = 0
  }
}
