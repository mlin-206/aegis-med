const $ = (selector) => document.querySelector(selector)
const header = $('header')
const menu = $('.hamburger')
const specialties = $('.submenu button')
const expanded = (el) => el.getAttribute('aria-expanded') === 'true'

function toggleSpecialties(open) {
  specialties.setAttribute('aria-expanded', open)
  $('#dropdown').hidden = !open
}
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  header.classList.toggle('open', open)
  if (!open) toggleSpecialties(false)
}
menu.addEventListener('click', () => {
  toggleMenu(!expanded(menu))
  if (expanded(menu)) $('nav a').focus()
})
specialties.addEventListener('click', () => toggleSpecialties(!expanded(specialties)))
document.addEventListener('click', (event) => {
  if (!event.target.closest('.submenu')) toggleSpecialties(false)
  if (!header.contains(event.target) || event.target.closest('a')) toggleMenu(false)
})
document.addEventListener('focusin', (event) => {
  if (!header.contains(event.target)) toggleMenu(false)
  if (!event.target.closest('.submenu')) toggleSpecialties(false)
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  if (expanded(specialties)) {
    toggleSpecialties(false)
    specialties.focus()
  } else if (expanded(menu)) {
    toggleMenu(false)
    menu.focus()
  }
})
matchMedia('(max-width:1000px)').addEventListener('change', () => toggleMenu(false))
const anchors = [...document.querySelectorAll('nav > a')].map((link) => [
  link,
  document.getElementById(link.hash.slice(1)),
])
function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 25)
  if (!$('.hero')) return
  let current = 0
  for (const [index, [, section]] of anchors.entries()) {
    if (section && section.getBoundingClientRect().top < innerHeight * 0.38) current = index
  }
  const viewingPaths = $('#specialties').getBoundingClientRect().top < innerHeight * 0.38 && current === 1
  specialties.classList.toggle('selected', viewingPaths)
  anchors.forEach(([link], i) => {
    if (i === current && !viewingPaths) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
updateHeader()
addEventListener('scroll', updateHeader, { passive: true })

const photos = [...document.querySelectorAll('.background img')]
if (photos.length) {
  let active = 0
  async function advance(step) {
    active = (active + step + photos.length) % photos.length
    const img = photos[active]
    if (!img.hasAttribute('src')) {
      img.srcset = img.dataset.srcset
      img.src = img.dataset.src
    }
    try {
      await img.decode()
    } catch {
      return
    }
    if (img !== photos[active]) return
    photos.forEach((photo) => {
      photo.classList.toggle('current', photo === img)
      photo.setAttribute('aria-hidden', photo !== img)
    })
    $('.location span').textContent = img.dataset.caption
    $('.location').classList.toggle('clinic', active === 2)
    $('.counter span').textContent = String(active + 1).padStart(2, '0')
    $('.track').style.setProperty('--slide', active * 100 + '%')
  }
  $('.prev').onclick = () => advance(-1)
  $('.next').onclick = () => advance(1)
  let start
  $('.hero').addEventListener(
    'touchstart',
    (e) => {
      start = e.touches[0]
    },
    { passive: true },
  )
  $('.hero').addEventListener('touchend', (e) => {
    if (!start) return
    const x = start.clientX - e.changedTouches[0].clientX
    const y = start.clientY - e.changedTouches[0].clientY
    if (Math.abs(x) > 65 && Math.abs(x) > 2 * Math.abs(y)) advance(Math.sign(x))
    start = null
  })
}
const search = $('.finder input')
if (search) {
  const rows = [...document.querySelectorAll('details')]
  const filter = () => {
    const query = search.value.trim().toLowerCase()
    let count = 0
    for (const row of rows) {
      const words = row.querySelector('summary').textContent + ' ' + row.querySelector('p').textContent
      row.hidden = !words.toLowerCase().includes(query)
      if (!row.hidden) count++
    }
    $('.results').textContent = query ? count + ' ' + (count === 1 ? 'match' : 'matches') : ''
    $('.empty').hidden = !!count
    $('.directory .accordion').hidden = !count
  }
  search.addEventListener('input', filter)
  filter()
}

const enquiryForm = $('#patient-enquiry')
if (enquiryForm) {
  const fields = enquiryForm.elements
  const treatment = fields.treatment
  const fallback = $('.intake-fallback')
  const draftLink = fallback.querySelector('a')
  const recipient = draftLink.href
  const requested = new URLSearchParams(location.search).get('treatment')
  if ([...treatment.options].some((option) => option.value === requested)) treatment.value = requested

  enquiryForm.addEventListener('input', () => {
    fallback.hidden = true
  })

  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const name = fields.patientName.value.trim()
    const country = fields.country.value.trim()
    const callback = fields.callback.value.trim()
    const language = fields.language.value.trim()
    const notes = fields.notes.value.trim()
    const message = [
      'Hello Aegis Med Global,',
      '',
      'I would like help planning my visit.',
      '',
      'Name: ' + name,
      'Country or region: ' + country,
      'Callback number: ' + callback,
      'Treatment or service: ' + treatment.value,
      ...(language ? ['Preferred language: ' + language] : []),
      ...(notes ? ['', 'Additional information:', notes] : []),
      '',
      'Please let me know what to prepare and how to share any documents you need.',
    ].join('\r\n')
    draftLink.href = recipient + '?subject=Patient%20enquiry&body=' + encodeURIComponent(message)
    fallback.hidden = false
    window.location.href = draftLink.href
  })
  enquiryForm.querySelector('fieldset').disabled = false
}
$('[data-about]')?.addEventListener('click', () => $('#about-dialog').showModal())
for (const modal of document.querySelectorAll('dialog')) {
  modal.querySelector('.dismiss').onclick = () => modal.close()
  modal.addEventListener('click', (e) => {
    if (e.target !== modal) return
    const r = modal.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close()
  })
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const watcher = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        if (isIntersecting) {
          target.classList.remove('waiting')
          watcher.unobserve(target)
        }
    },
    { rootMargin: '0px 0px -4% 0px' },
  )
  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add('waiting')
      el.addEventListener('focusin', () => el.classList.remove('waiting'))
      watcher.observe(el)
    }
  })
}
