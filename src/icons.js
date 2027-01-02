const paths = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  upRight: 'M5 19 19 5M6 5h13v13',
  chevron: 'm5 9 7 7 7-7',
  close: 'm5 5 14 14M5 19 19 5',
  menu: 'M2 8h20M2 16h20',
  pin: 'M19.5 10c0 5.4-7.5 12-7.5 12S4.5 15.4 4.5 10a7.5 7.5 0 1 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 18.5 18.5 0 0 1-8.1-2.9 18 18 0 0 1-5.5-5.5 18.5 18.5 0 0 1-2.9-8.1A2 2 0 0 1 5.3 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2l-1.3 1.3a15 15 0 0 0 5.5 5.5l1.3-1.3a2 2 0 0 1 2-.6l3 .5a2 2 0 0 1 1.3 1.8Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  plus: 'M4 12h16M12 4v16',
  search: 'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z',
}
export function icon(name) {
  return `<svg class="icon ${name}" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
}

const illustrations = {
  medical: `<path d="M12 6H8a3 3 0 0 0-3 3v8a11 11 0 0 0 22 0V9a3 3 0 0 0-3-3h-4M12 4v5m8-5v5M16 28v4a11.5 11.5 0 0 0 23 0v-6"/><circle cx="39" cy="20" r="6"/><circle cx="39" cy="20" r="2"/>`,
  lotus: `<path d="M24 38c-10-10-10-22 0-34 10 12 10 24 0 34Zm0 0C13 36 7 26 7 12c4 1 7 3 10 7m7 19c11-2 17-12 17-26-4 1-7 3-10 7M9 23l-7-2c2 12 9 19 22 17 13 2 20-5 22-17l-7 2M6 42c6 3 14 1 18-4 4 5 12 7 18 4"/>`,
  globe: `<circle cx="22" cy="26" r="18"/><path d="M4 26h34M22 8c-12 9-12 27 0 36 6-5 9-11 9-18M22 8c3 2 5 5 6 8M7 16q9 6 21 3M8 37q14-8 28 0"/><path fill="var(--paper)" d="m24 15 3-3 5 1 8-8q5-4 5 1l-8 10 1 5-2 2-5-6Z"/>`,
  care: `<path d="M28 23S16 16 16 10a6.5 6.5 0 0 1 12-3 6.5 6.5 0 0 1 12 3c0 6-12 13-12 13ZM3 26h7v16H3zM10 29c7-5 10-3 14-1h6c5 0 5 6 0 6h-9m12-1 9-5c3-2 6 2 3 5L31 43c-5 3-13-5-21-4"/>`,
}
export function drawing(name) {
  return `<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${illustrations[name]}</svg>`
}
