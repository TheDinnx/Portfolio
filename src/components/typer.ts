export function startTyper(el: HTMLElement, words: readonly string[]): () => void {
  let li = 0
  let ci = 0
  let deleting = false
  let wait = 0

  const id = window.setInterval(() => {
    if (!el.isConnected) {
      window.clearInterval(id)
      return
    }
    if (wait > 0) {
      wait--
      return
    }
    const word = words[li]
    if (!deleting) {
      ci++
      el.textContent = word.slice(0, ci)
      if (ci >= word.length) {
        deleting = true
        wait = 24
      }
    } else {
      ci--
      el.textContent = word.slice(0, ci)
      if (ci <= 0) {
        deleting = false
        li = (li + 1) % words.length
        wait = 6
      }
    }
  }, 90)

  return () => window.clearInterval(id)
}
