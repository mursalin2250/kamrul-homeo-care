import bn from '../content/bn'

// Visitor's own choice wins. Otherwise Bangla for devices on Bangladesh time.
function detect() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'bn') return saved
  } catch { /* storage blocked: fall through */ }
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  return zone === 'Asia/Dhaka' || zone === 'Asia/Dacca' ? 'bn' : 'en'
}

export let lang = detect()
const listeners = new Set()
export const onLang = (fn) => (listeners.add(fn), () => listeners.delete(fn))

const TITLES = { en: document.title, bn: 'ডা. কামরুলের হোমিওপ্যাথিক কেয়ার | সিলেট' }
function apply() {
  document.documentElement.lang = lang
  document.title = TITLES[lang]
}
apply()

// fetch the Bangla font early so switching does not flash a fallback face
for (const weight of [400, 500, 600, 700]) document.fonts?.load(`${weight} 16px 'Hind Siliguri'`, 'অ')

// standalone figures such as "6" or "5,000+" also switch to Bangla digits
const digits = (text) => (/^[\d,]+\+?$/.test(text) ? text.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : text)
export const t = (text) => (lang === 'bn' ? bn[text] || digits(text) : text)

export function localise(value) {
  if (typeof value === 'string') return t(value)
  if (Array.isArray(value)) return value.map(localise)
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localise(v)]))
}

export function toggleLang() {
  lang = lang === 'bn' ? 'en' : 'bn'
  try { localStorage.setItem('lang', lang) } catch { /* choice just is not remembered */ }
  apply()
  listeners.forEach((fn) => fn())
}
