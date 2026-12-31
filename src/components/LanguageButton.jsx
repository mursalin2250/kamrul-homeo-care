import { lang, toggleLang } from '../lib/lang'

export default function LanguageButton() {
  const next = lang === 'bn' ? 'en' : 'bn'
  return (
    <button type="button" className="lang-button" onClick={toggleLang}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />
      </svg>
      <span lang={next}>{next === 'bn' ? 'বাংলা' : 'English'}</span>
    </button>
  )
}
