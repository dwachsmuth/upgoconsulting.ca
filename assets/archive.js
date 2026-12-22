// Every title and download is an ordinary link even without JavaScript.
const collection = document.getElementById('collection')
const reports = [...collection.querySelectorAll('article')]
const tools = document.querySelector('.toolbar')
const topics = tools.querySelector('.topics')
const topic = document.getElementById('topic')
const place = document.getElementById('place')
const views = tools.querySelectorAll('[data-view]')
const statusLine = document.getElementById('status')

const labels = [...new Set(reports.map(r => r.dataset.topic))]
for (const value of ['', ...labels]) {
  const count = reports.filter(r => !value || r.dataset.topic === value).length
  const label = value || 'All reports'
  const compact = label === 'Evictions and housing transitions' ? 'Evictions & housing' : label
  topic.add(new Option(compact + ' (' + count + ')', value))
  const button = document.createElement('button')
  button.type = 'button'
  button.value = value
  button.textContent = label
  const total = document.createElement('span')
  total.textContent = count
  button.append(' ', total)
  button.addEventListener('click', () => chooseTopic(value))
  topics.append(button)
}

function chooseTopic(value) {
  topic.value = value
  for (const button of topics.children) {
    button.setAttribute('aria-pressed', String(value === button.value))
  }
  // Limit the choices to places with reports in the selected topic.
  const matches = reports.filter(r => !value || r.dataset.topic === value)
  const locations = [...new Set(matches.map(r => r.dataset.location))]
  locations.sort((a, b) => a.localeCompare(b, 'en'))
  place.replaceChildren(new Option('All locations', ''))
  for (const name of locations) {
    const count = matches.filter(r => r.dataset.location === name).length
    place.add(new Option(name + ' (' + count + ')', name))
  }
  filter()
}

function filter() {
  let shown = 0
  for (const report of reports) {
    report.hidden = (topic.value !== '' && topic.value !== report.dataset.topic) ||
      (place.value !== '' && place.value !== report.dataset.location)
    if (!report.hidden) shown++
  }
  statusLine.textContent = shown + (shown === 1 ? ' report' : ' reports') +
    (topic.value ? ' on ' + topic.value.toLowerCase() : '') +
    (place.value ? ' for ' + place.value : ' in the archive')
}
topic.addEventListener('change', () => chooseTopic(topic.value))
place.addEventListener('change', filter)

for (const button of views) {
  button.addEventListener('click', () => {
    collection.dataset.view = button.dataset.view
    for (const other of views) other.setAttribute('aria-pressed', String(other === button))
  })
}

function revealLinkedReport() {
  const report = reports.find(r => '#' + r.id === location.hash)
  if (report?.hidden) {
    chooseTopic('')
    report.scrollIntoView()
  }
}
window.addEventListener('hashchange', revealLinkedReport)
chooseTopic('')
tools.hidden = false
