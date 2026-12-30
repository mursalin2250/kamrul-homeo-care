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
const EN_TITLE = document.title

function apply() {
  document.documentElement.lang = lang
  document.title = lang === 'bn' ? 'ডা. কামরুলের হোমিওপ্যাথিক কেয়ার | সিলেট' : EN_TITLE
}
apply()
// fetch the Bangla font early so the first switch does not flash a fallback
document.fonts?.load('400 1em "Hind Siliguri"', 'অ')

export const t = (text) => (lang === 'bn' && bn[text]) || text

export function localise(value) {
  if (typeof value === 'string') return t(value)
  if (Array.isArray(value)) return value.map(localise)
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localise(v)]))
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const getLang = () => lang

export function toggleLang() {
  lang = lang === 'bn' ? 'en' : 'bn'
  try { localStorage.setItem('lang', lang) } catch { /* storage blocked: switch anyway */ }
  apply()
  listeners.forEach((listener) => listener())
}
