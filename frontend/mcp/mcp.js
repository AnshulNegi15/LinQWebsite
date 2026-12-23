const panel = document.querySelector('.conversation')
const controls = panel.querySelector('.controls')
const slides = [...panel.querySelectorAll('article')]
const counter = panel.querySelector('#counter')
let current = 0

function select(index) {
  current = (index + slides.length) % slides.length
  slides.forEach((slide, i) => { slide.hidden = i !== current })
  counter.textContent = `${current + 1} / ${slides.length}`
}

function openExample() {
  const index = slides.findIndex(slide => slide.id === location.hash.slice(1))
  if (index === -1) return
  select(index)
  panel.focus({ preventScroll: true })
  panel.scrollIntoView({ block: 'center' })
}

function step(direction) {
  select(current + direction)
  if (location.hash.startsWith('#example-')) {
    history.replaceState(null, '', '#' + slides[current].id)
  }
}

for (const button of controls.querySelectorAll('button')) {
  button.addEventListener('click', () => step(Number(button.dataset.step)))
}

panel.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    step(event.key === 'ArrowRight' ? 1 : -1)
  }
})

for (const link of document.querySelectorAll('.tool-list a')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    openExample()
  })
}

select(0)
controls.hidden = false
window.addEventListener('hashchange', openExample)
openExample()

function revealGuide() {
  const target = document.getElementById(location.hash.slice(1))
  if (!target?.matches('.guide details')) return
  target.open = true
  const section = ['chatgpt', 'claude', 'codex'].includes(target.id) ? document.querySelector('.guide') : target
  section.scrollIntoView({ block: 'start' })
}

window.addEventListener('hashchange', revealGuide)
revealGuide()

const copy = document.getElementById('copy')
copy.hidden = false
copy.addEventListener('click', async () => {
  const status = document.getElementById('copy-status')
  try {
    await navigator.clipboard.writeText(document.getElementById('endpoint').textContent)
    status.textContent = 'Server URL copied.'
  } catch {
    status.textContent = 'Select the server URL above and copy it manually.'
  }
})
