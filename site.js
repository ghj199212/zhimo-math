const menu = document.querySelector('.menu')
const nav = document.getElementById('links')

function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}

menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false)
    menu.focus()
  }
})
document.querySelector('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) showMenu(false)
})

const install = document.getElementById('install')
function showInstall() {
  install.open = true
}
document.querySelector('a[href="#install"]').addEventListener('click', showInstall)
if (location.hash === '#install') showInstall()

const tabs = [...document.querySelectorAll('[role="tab"]')]
function selectTool(selected) {
  for (const tab of tabs) {
    const active = tab === selected
    tab.setAttribute('aria-selected', String(active))
    tab.tabIndex = active ? 0 : -1
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active
  }
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    selectTool(tab)
    const panel = document.getElementById(tab.getAttribute('aria-controls'))
    if (panel.getBoundingClientRect().bottom > window.innerHeight) {
      document.getElementById('features').scrollIntoView()
    }
  })
  tab.addEventListener('keydown', event => {
    const positions = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }
    const next = tabs[positions[event.key]]
    if (next) {
      event.preventDefault()
      selectTool(next)
      next.focus()
    }
  })
})

const dialog = document.querySelector('dialog')
const viewer = dialog.querySelector('.viewer')
const image = dialog.querySelector('img')
const caption = dialog.querySelector('.controls span')
const previews = [...document.querySelectorAll('.preview')]
const [previous, next] = dialog.querySelectorAll('.controls button')
let current = 0

function displayImage(index) {
  current = (index + previews.length) % previews.length
  const preview = previews[current]
  const source = preview.querySelector('img')
  const tab = document.getElementById('tab-' + preview.dataset.preview)
  const title = tab ? tab.textContent.trim() : '课堂界面'
  viewer.classList.remove('zoom')
  image.src = source.src
  image.alt = source.alt
  caption.textContent = title + '　' + (current + 1) + ' / ' + previews.length
}

previews.forEach((button, index) => {
  button.addEventListener('click', () => {
    displayImage(index)
    dialog.showModal()
  })
})
previous.addEventListener('click', () => displayImage(current - 1))
next.addEventListener('click', () => displayImage(current + 1))
dialog.querySelector('.close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') displayImage(current - 1)
  if (event.key === 'ArrowRight') displayImage(current + 1)
})
image.addEventListener('click', event => {
  const bounds = image.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width
  const y = (event.clientY - bounds.top) / bounds.height
  if (viewer.classList.toggle('zoom')) {
    viewer.scrollLeft = x * image.width - viewer.clientWidth / 2
    viewer.scrollTop = y * image.height - viewer.clientHeight / 2
  }
})
