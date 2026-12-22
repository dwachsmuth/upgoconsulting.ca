// The static page contains the complete index and all the PDF links.
const collection = document.getElementById('collection')
const reports = [...collection.querySelectorAll('article')]
const tools = document.querySelector('.toolbar')
const places = tools.querySelector('.places')
const picker = document.getElementById('place')
const views = tools.querySelectorAll('[data-view]')
const statusLine = document.getElementById('status')

const labels = [...new Set(reports.map(report => report.dataset.location))]
labels.sort((a, b) => a.localeCompare(b, 'en'))
for (const location of ['', ...labels]) {
  const count = reports.filter(r => !location || r.dataset.location === location).length
  const name = location || 'All reports'
  const option = new Option(name + ' (' + count + ')', location)
  picker.add(option)
  const button = document.createElement('button')
  button.type = 'button'
  button.value = location
  button.textContent = name
  const total = document.createElement('span')
  total.textContent = count
  button.append(' ', total)
  button.addEventListener('click', () => filter(location))
  places.append(button)
}
function filter(location) {
  let shown = 0
  for (const report of reports) {
    report.hidden = Boolean(location) && report.dataset.location !== location
    if (!report.hidden) shown++
  }
  for (const button of places.children) {
    button.setAttribute('aria-pressed', String(location === button.value))
  }
  picker.value = location
  statusLine.textContent = shown + (shown === 1 ? ' report' : ' reports') +
    (location ? ' for ' + location : ' in the archive')
}
picker.addEventListener('change', () => filter(picker.value))
for (const button of views) {
  button.addEventListener('click', () => {
    collection.dataset.view = button.dataset.view
    for (const other of views) other.setAttribute('aria-pressed', String(other === button))
  })
}
function revealLinkedReport() {
  const report = reports.find(r => '#' + r.id === location.hash)
  if (report?.hidden) {
    filter('')
    report.scrollIntoView()
  }
}
window.addEventListener('hashchange', revealLinkedReport)
filter('')
tools.hidden = false
