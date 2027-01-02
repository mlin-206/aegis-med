import { mkdirSync, writeFileSync, cpSync } from 'node:fs'
import { icon, drawing } from './icons.js'
import {
  domain,
  pages,
  slides,
  contact,
  medical,
  ayurveda,
  services,
  stages,
  faq,
  programmes,
} from './content.js'

const dial = (phone) => phone.replace(/[^+\d]/g, '')
const tel = (phone) => 'tel:' + dial(phone)
const email = 'mailto:' + contact.email
const logo = `<a class="logo" href="/" aria-label="Aegis Med Global home"><img class="mark" src="/brand/aegis-shield.webp" width="149" height="160" alt=""><span>AEGIS <small>MED GLOBAL</small></span></a>`
const arrow = icon('upRight')
const enquiryUrl = (topic = '') => '/enquiry/' + (topic ? '?treatment=' + encodeURIComponent(topic) : '')
const programmeName = (title, i) => `${7 * (i + 1)}-Day ${title} Programme`
const button = (label = 'Plan Your Journey', topic = '') =>
  `<a class="button gold" href="${enquiryUrl(topic)}">${label} ${arrow}</a>`
const heading = (label) => `<div class="label">${label}</div>`
const links = [
  ['/#about', 'About Us'],
  ['/medical-specialties/', 'Medical Specialties'],
  ['/ayurveda/', 'Ayurveda & Wellness'],
  ['/#services', 'Patient Services'],
  ['/#journey', 'Your Journey'],
  ['/#faq', 'FAQs'],
]
const navLink = (i) => `<a href="${links[i][0]}">${links[i][1]}</a>`
const header = (page) => `<a href="#main" class="skip">Skip to content</a>
<header><div class="wrap mast">
  ${logo}
  <nav id="navigation" aria-label="Main">
    <a href="/" ${!page ? 'aria-current="page"' : ''}>Home</a>
    ${navLink(0)}
    <div class="submenu">
      <button aria-expanded="false" aria-controls="dropdown" ${['medical-specialties', 'ayurveda'].includes(page) ? 'class="selected"' : ''}>Specialties ${icon('chevron')}</button>
      <div id="dropdown" hidden>${navLink(1)}${navLink(2)}</div>
    </div>
    ${navLink(3)}${navLink(4)}
  </nav>
  <a href="/enquiry/" class="button contact" ${page === 'enquiry' ? 'aria-current="page"' : ''}>Patient Enquiry ${arrow}</a>
  <button aria-label="Toggle navigation" aria-controls="navigation" aria-expanded="false" class="hamburger">${icon('menu')}${icon('close')}</button>
</div></header>`

const quickLinks = [
  ['medical', 1, 'Medical Specialties', '14 fields of expertise'],
  ['lotus', 2, 'Ayurveda & Wellness', 'Traditional care in Kerala'],
  ['care', 3, 'Patient Services', 'Personalised assistance'],
  ['globe', 4, 'Your Journey', 'From enquiry to return'],
]
function hero() {
  return `<section class="hero" aria-label="Healthcare in India">
    <div class="background">
     ${slides.map(([image, caption, alt], i) => `<img class="${!i ? 'current' : ''}" ${i ? 'data-' : ''}src="/images/${image}.webp" ${i ? 'data-' : ''}srcset="/images/${image}-sm.webp 1080w, /images/${image}.webp 2400w" sizes="100vw" alt="${alt}" data-caption="${caption}" aria-hidden="${!!i}" ${i ? '' : 'fetchpriority="high"'}>`).join('')}
    </div>
    <div class="wrap hero-inner">
      <div class="intro">
        ${heading('Medical Tourism in India')}
        <h1>Personalised Healthcare.<br><em>Global Connections.</em></h1>
        <p>We connect international patients with specialist care in India, coordinating everything from hospital appointments to travel, stays and recovery.</p>
        <div class="actions">${button()}<a class="button outline" href="#services">Explore Services ${icon('arrow')}</a></div>
      </div>
      <div class="controls" role="group" aria-label="Photo gallery">
        <button class="circle prev" aria-label="Previous photo">${icon('arrow')}</button>
        <button class="circle next" aria-label="Next photo">${icon('arrow')}</button>
        <div class="counter"><span>01</span><div class="track"></div>03</div>
        <div class="location" aria-live="polite">${icon('pin')} ${icon('plus')}<span>${slides[0][1]}</span></div>
      </div>
    </div>
  </section>
  <div class="quick"><div class="wrap">
    ${quickLinks.map(([key, i, title, subtitle]) => `<a href="${links[i][0]}">${drawing(key)}<div>${title}<small>${subtitle}</small></div>${arrow}</a>`).join('')}
  </div></div>`
}

function layout(page, main) {
  const [title, description] = pages[page]
  const url = domain + (page ? '/' + page + '/' : '/')
  const fullTitle = title + ' | Aegis Med Global'
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': domain + '/#organization',
    name: 'Aegis Med Global',
    url: domain,
    logo: domain + '/brand/aegis-shield.png',
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.office.slice(0, 2).join(', '),
      addressLocality: 'Ernakulam',
      postalCode: '683104',
      addressRegion: 'Kerala',
      addressCountry: 'IN',
    },
    founder: { '@type': 'Person', name: 'Dr. Asha Abraham' },
    contactPoint: contact.phones.map((phone) => ({
      '@type': 'ContactPoint',
      telephone: dial(phone),
      email: contact.email,
      contactType: 'International patient enquiries',
    })),
  }
  const items = page === 'ayurveda' ? ayurveda : medical
  const catalog = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    url,
    description,
    provider: { '@id': domain + '/#organization' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: title,
      itemListElement: items.map(([name, description]) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: name + ' coordination', description },
      })),
    },
  }
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#123d37">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:image" content="${domain}/images/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/brand/favicon.png" type="image/png">
<link rel="preload" as="font" type="font/woff2" href="/fonts/newsreader.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fonts/newsreader-italic.woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify(page && page !== 'enquiry' ? [org, catalog] : org)}</script>
<script src="/site.js" defer></script>
</head>
<body>${header(page)}<main id="main">${main}</main>${footer(page)}</body>
</html>`
}
function accordion(rows, directory = false) {
  return `<div class="accordion">${rows
    .map(
      ([title, body], i) => `
  <details>
    <summary>${directory ? `<span>${String(i + 1).padStart(2, '0')}</span>` : ''}${title}${icon('plus')}</summary>
    <div><p>${body}</p>${directory ? `<a href="${enquiryUrl(title)}" class="text-link">Enquire about this care ${arrow}</a>` : ''}</div>
  </details>`,
    )
    .join('')}</div>`
}
const photo = (image, alt) => `<img loading="lazy" src="/images/${image}.webp" alt="${alt}">`

function home() {
  return (
    hero() +
    `
 <section class="section wrap split about" id="about">
   <div class="portrait reveal">
    ${photo('consultation', 'A patient talking with a doctor')}
    ${photo('support', 'A reassuring hand held in two hands')}
   </div>
   <div class="copy reveal">
    ${heading('About Aegis Med Global')}
    <h2>Bringing healthcare and <em>hospitality</em> together.</h2>
    <p>When you travel for care, a room near the hospital or a conversation in your own language can make a real difference.</p>
    <p>Our founder, Dr. Asha Abraham, is an Ayurveda and wellness specialist with over 15 years of experience. She created Aegis Med Global to give international patients and their families a personal point of contact in India, from choosing a specialist to arranging the journey home.</p>
    <button class="text-link" data-about>Our mission & values ${arrow}</button>
   </div>
 </section>
 <section class="paths" id="specialties">
   <div class="section wrap">
    ${heading('Our specialties')}
    <h2>What kind of <em>care</em> are you looking for?</h2>
    <div class="path-grid">
    ${[
      ['medical-specialties', 'surgery', 'Medical Specialties', 'Explore 14 specialties'],
      ['ayurveda', 'ayurveda', 'Ayurveda & Wellness', 'Discover Kerala’s traditions'],
    ]
      .map(
        ([slug, image, title, desc]) => `
     <a href="/${slug}/" class="path reveal">
       ${photo(image, '')}
       <div><h3>${title}</h3><p>${desc}</p></div>
       <span class="circle">${arrow}</span>
     </a>`,
      )
      .join('')}
    </div>
   </div>
 </section>
 <section class="section wrap split services" id="services">
   <div class="reveal">
    ${heading('International patient services')}
    <h2>Support for <em>every step.</em></h2>
    ${accordion(services)}
   </div>
   <figure class="reveal">${photo('canal', 'A boat on a quiet palm-lined canal in Kerala')}</figure>
 </section>
 <section class="journey" id="journey">
   <div class="section wrap">
    ${heading('Your journey')}
    <h2>From enquiry <em>to return.</em></h2>
    <ol>${stages
      .map(
        ([title, text], i) => `
     <li class="reveal"><span>0${i + 1}</span><h3>${title}</h3><p>${text}</p></li>`,
      )
      .join('')}</ol>
    ${button()}
   </div>
 </section>
 <section class="section wrap split faq" id="faq">
   <div class="reveal">${heading('Common questions')}<h2>Before <em>you travel.</em></h2></div>
   ${accordion(faq)}
 </section>`
  )
}

function detail(page) {
  const wellness = page === 'ayurveda'
  const other = wellness ? 1 : 2
  return `<div class="detail">
  <section class="lead">
    <div class="wrap">
    <a class="back" href="/#specialties">${icon('arrow')} All specialties</a>
    <h1>${wellness ? 'Ayurveda &amp;<br><em>Holistic Wellness.</em>' : 'Medical Specialties<br><em>in India.</em>'}</h1>
    <p>${wellness ? 'Explore traditional therapies and wellness programmes in Kerala. We connect you with Ayurvedic centres and qualified practitioners for an individual assessment.' : 'We help international patients connect with hospitals and specialists across India, coordinate consultations and request estimates before travelling.'}</p>
    </div>
    <img src="/images/${wellness ? 'wellness' : 'doctor'}.webp" alt="">
  </section>
  <section class="section wrap split directory">
   <div>
    ${heading(wellness ? 'Traditional Ayurveda' : 'Modern medicine')}
    <h2>${wellness ? 'Explore <em>therapies.</em>' : 'Find a <em>specialty.</em>'}</h2>
    <label class="finder">${icon('search')}<input type="search" aria-label="Search ${wellness ? 'therapies' : 'specialties'}" placeholder="${wellness ? 'Try “rejuvenation”' : 'Try “heart” or “orthopaedics”'}"></label>
    <p class="results" role="status"></p>
    ${button('Make an Enquiry', wellness ? 'Ayurveda & Wellness' : 'Medical Specialties')}
   </div>
   <div>${accordion(wellness ? ayurveda : medical, true)}
    <p hidden class="empty">We couldn’t find a match. Try a different term or ask us about your needs.</p>
   </div>
  </section>
  ${
    wellness
      ? `<section class="programmes"><div class="section wrap">
     ${heading('Wellness in Kerala')}
     <h2>Ayurvedic <em>programmes.</em></h2>
     <p>Your practitioner determines the duration, therapies and suitability of your programme after a personal assessment.</p>
     <div>${programmes.map((title, i) => `<a class="reveal" href="${enquiryUrl(programmeName(title, i))}"><span>${7 * (i + 1)} days</span>${title}${arrow}</a>`).join('')}</div>
    </div></section>`
      : ''
  }
  <div class="also wrap"><span>Also explore</span><a href="${links[other][0]}">${links[other][1]} ${arrow}</a></div>
 </div>`
}

function contactDetails() {
  return `<div class="contact-details">
    ${contact.phones.map((phone) => `<a href="${tel(phone)}">${icon('phone')}${phone}</a>`).join('')}
    <a href="${email}">${icon('mail')}${contact.email}</a>
    <address>${icon('pin')}<span>${contact.office.join('<br>')}</span></address>
  </div>`
}

function enquiryPage() {
  const options = (names) => names.map((name) => `<option>${name}</option>`).join('')
  return `<section class="lead enquiry-lead">
    <div class="wrap">
      ${heading('International Patient Services')}
      <h1>Patient <em>enquiry.</em></h1>
      <p>Tell us what kind of care you’re looking for. Our team can help you plan your visit and confirm which records your provider needs.</p>
    </div>
    <img src="/images/doctor.webp" alt="">
  </section>
  <div class="wrap enquiry-layout">
    <form class="intake" id="patient-enquiry" aria-labelledby="intake-title">
      <h2 id="intake-title">Tell us about your enquiry</h2>
      <p class="intake-hint">Please fill in the required fields. Optional fields are marked.</p>
      <fieldset disabled>
        <div class="intake-fields">
          <label>Name<input name="patientName" autocomplete="name" maxlength="120" placeholder="Enter your name" required></label>
          <label>Country or region<input name="country" autocomplete="country-name" maxlength="80" placeholder="Enter your country or region" required></label>
          <label>Callback number<input type="tel" name="callback" autocomplete="tel" maxlength="32" placeholder="Enter number with country code" required></label>
          <label>Preferred language <span>(optional)</span><input name="language" maxlength="60" placeholder="e.g. English"></label>
          <label class="field-wide">Treatment or service
            <select name="treatment" required>
              <option value="">Select a treatment or service</option>
              <optgroup label="Medical care">${options(['Medical Specialties', ...medical.map(([name]) => name)])}</optgroup>
              <optgroup label="Ayurveda and wellness">${options(['Ayurveda & Wellness', ...ayurveda.map(([name]) => name), ...programmes.map(programmeName)])}</optgroup>
              <optgroup label="Other enquiries">${options(['Travel & accommodation', 'Patient support', 'I’m not sure yet'])}</optgroup>
            </select>
          </label>
        </div>
        <label class="intake-notes">Additional information <span>(optional)</span>
          <textarea name="notes" rows="4" maxlength="600" placeholder="Describe your medical condition"></textarea>
        </label>
        <div class="intake-actions">
          <p>Your email app will open a draft for you to review and send.</p>
          <button type="submit" class="button gold">${icon('mail')} Prepare email enquiry ${arrow}</button>
          <p class="intake-fallback" role="status" hidden>If your email app didn’t open, <a href="${email}">open the draft again</a> or contact our team directly.</p>
        </div>
      </fieldset>
      <noscript><p>Email <a href="${email}">${contact.email}</a> to make an enquiry.</p></noscript>
    </form>
    <aside class="intake-contact" aria-labelledby="intake-contact-title">
      <h2 id="intake-contact-title">Talk to our team</h2>
      <p>Dr. Asha Abraham <small>Managing Director</small></p>
      ${contactDetails()}
    </aside>
  </div>`
}

function footer(page) {
  return `${page === 'enquiry' ? '' : `<aside class="closing">
   <div class="wrap">
    <h2>Let’s plan <em>your journey.</em></h2>
    ${button('Get in Touch')}
   </div>
 </aside>`}
 <footer>
  <div class="wrap">
    <div class="footer-main">
      <div>${logo}<p>Medical tourism and international patient services in India.</p></div>
      <div><h3>Explore</h3>${[0, 1, 2].map(navLink).join('')}</div>
      <div><h3>Plan your visit</h3>${[3, 4, 5].map(navLink).join('')}<a href="/enquiry/">Patient Enquiry</a></div>
      <div><h3>Contact us</h3>
       ${contactDetails()}
      </div>
    </div>
    <p class="notice"><strong>Important information</strong> Aegis Med Global provides medical tourism facilitation, international patient assistance and wellness travel coordination. It does not independently diagnose, prescribe or provide medical treatment. Clinical assessments, treatment recommendations and medical decisions are made by appropriately qualified healthcare professionals. Ayurvedic therapies and programmes are subject to individual assessment and practitioner recommendations. Specialty and treatment availability depends on the selected healthcare provider and applicable regulations.</p>
    <div class="end"><span>© ${new Date().getFullYear()} Aegis Med Global</span><a href="#main">Back to top ${icon('arrow')}</a></div>
  </div>
 </footer>
 <dialog id="about-dialog" aria-labelledby="about-title">
  <button class="dismiss" aria-label="Close">${icon('close')}</button>
  ${heading('About Aegis')}
  <h2 id="about-title">Our <em>purpose.</em></h2>
  <h3>Our vision</h3><p>We want every international patient to feel understood and supported when seeking healthcare or holistic wellness in India.</p>
  <h3>Our mission</h3><p>To make healthcare travel to India more accessible and comfortable by connecting people with appropriate providers and coordinating the medical, travel and hospitality arrangements around their needs.</p>
  <h3>Our values</h3><p>Trust starts with clear communication. We show compassion by respecting every family’s circumstances, and integrity by being honest about what we can arrange. Our commitment to personalised care means staying involved through your return home.</p>
 </dialog>
`
}
mkdirSync('dist', { recursive: true })
cpSync('public', 'dist', { recursive: true })
for (const page of Object.keys(pages)) {
  const path = 'dist/' + page
  mkdirSync(path, { recursive: true })
  writeFileSync(path + '/index.html', layout(page, page === 'enquiry' ? enquiryPage() : page ? detail(page) : home()))
}
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages)
  .map((page) => `<url><loc>${domain}/${page ? page + '/' : ''}</loc></url>`)
  .join('\n')}
</urlset>`,
)
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + domain + '/sitemap.xml\n')
