const root = document.documentElement
const toggle = document.querySelector('.theme-toggle')
try { root.dataset.theme = localStorage.getItem('cy-theme') || 'dark' } catch {}
function label() {
  toggle.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme')
}
label()
toggle.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  try { localStorage.setItem('cy-theme', root.dataset.theme) } catch {}
  label()
}

const filters = document.querySelectorAll('.filter-button')
for (const button of filters) {
  button.onclick = () => {
    for (const item of filters) {
      item.classList.toggle('is-active', item === button)
      item.setAttribute('aria-pressed', String(item === button))
    }
    for (const row of document.querySelectorAll('.publication-list li')) {
      row.classList.toggle('is-hidden', button.dataset.filter !== 'all' && !row.dataset.tags.split(' ').includes(button.dataset.filter))
    }
  }
}

