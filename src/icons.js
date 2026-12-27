const paths = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  upRight: 'M5 19 19 5M6 5h13v13',
  chevron: 'm5 9 7 7 7-7',
  close: 'm5 5 14 14M5 19 19 5',
  menu: 'M2 8h20M2 16h20',
  pin: 'M19.5 10c0 5.4-7.5 12-7.5 12S4.5 15.4 4.5 10a7.5 7.5 0 1 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  whatsapp:
    'M21.7 11.8A9.7 9.7 0 0 1 7.3 20.4L2 22l1.5-5.2A9.7 9.7 0 1 1 21.7 11.8ZM8 7c-1 .5-1.7 2.2-.3 4.5 1.3 2.1 3.8 4.1 6 4.8 1.6.4 3.3-.4 3.4-2.1l-2.7-1.3-1.1 1.3a8.8 8.8 0 0 1-3.8-3.5l1-1.3-1-2.4Z',
  plus: 'M4 12h16M12 4v16',
  search: 'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z',
}
export function icon(name) {
  return `<svg class="icon ${name}" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
}

// Mirrored leaves around the central petal and cross
export const mark = `<svg class="mark" viewBox="0 0 60 54" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
<path d="M30 47C12 32 23 11 30 3c7 8 18 29 0 44Z"/>
${[1, -1].map((dir) => `<g transform="translate(30 0) scale(${dir} 1)"><path d="M0 47c-13-3-21-16-21-35 4 1 9 4 12 8M0 47C-15 49-25 40-28 25c3 .2 6 1.2 9 2.4M0 47c-2-10-9-17-17-19"/></g>`).join('')}
<path stroke-width="2.6" d="M30 18v12m-6-6h12"/></svg>`

const illustrations = {
  medical: `<path d="M12 6H8a3 3 0 0 0-3 3v8a11 11 0 0 0 22 0V9a3 3 0 0 0-3-3h-4M12 4v5m8-5v5M16 28v4a11.5 11.5 0 0 0 23 0v-6"/><circle cx="39" cy="20" r="6"/><circle cx="39" cy="20" r="2"/>`,
  lotus: `<path d="M24 38c-10-10-10-22 0-34 10 12 10 24 0 34Zm0 0C13 36 7 26 7 12c4 1 7 3 10 7m7 19c11-2 17-12 17-26-4 1-7 3-10 7M9 23l-7-2c2 12 9 19 22 17 13 2 20-5 22-17l-7 2M6 42c6 3 14 1 18-4 4 5 12 7 18 4"/>`,
  globe: `<circle cx="22" cy="26" r="18"/><path d="M4 26h34M22 8c-12 9-12 27 0 36 6-5 9-11 9-18M22 8c3 2 5 5 6 8M7 16q9 6 21 3M8 37q14-8 28 0"/><path fill="var(--paper)" d="m24 15 3-3 5 1 8-8q5-4 5 1l-8 10 1 5-2 2-5-6Z"/>`,
  care: `<path d="M28 23S16 16 16 10a6.5 6.5 0 0 1 12-3 6.5 6.5 0 0 1 12 3c0 6-12 13-12 13ZM3 26h7v16H3zM10 29c7-5 10-3 14-1h6c5 0 5 6 0 6h-9m12-1 9-5c3-2 6 2 3 5L31 43c-5 3-13-5-21-4"/>`,
}
export function drawing(name) {
  return `<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${illustrations[name]}</svg>`
}
