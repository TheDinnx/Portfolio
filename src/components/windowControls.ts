import { byId } from '../utils'

export function initWindowControls(onClose: () => void): void {
  const win = byId('win')
  const desk = byId<HTMLButtonElement>('desk')

  byId('wMin').onclick = (e) => {
    e.stopPropagation()
    win.classList.remove('maxi')
    win.classList.toggle('mini')
  }

  byId('wMax').onclick = (e) => {
    e.stopPropagation()
    win.classList.remove('mini')
    win.classList.toggle('maxi')
  }

  byId('wClose').onclick = (e) => {
    e.stopPropagation()
    onClose()
    win.classList.remove('on')
    win.classList.add('off')
    setTimeout(() => {
      win.style.display = 'none'
      desk.hidden = false
      desk.focus()
    }, 480)
  }

  desk.onclick = () => {
    desk.hidden = true
    win.classList.remove('off', 'mini', 'maxi')
    win.style.display = ''
    win.classList.add('on')
    setTimeout(() => win.classList.remove('on'), 500)
  }
}
