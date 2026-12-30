import { Languages } from 'lucide-react'
import { lang, toggleLang } from '../lib/lang'

export default function LanguageButton() {
  const next = lang === 'bn' ? 'en' : 'bn'
  return (
    <button type="button" className="lang-button" onClick={toggleLang}>
      <Languages size={18} aria-hidden="true" />
      <span lang={next}>{next === 'bn' ? 'বাংলা' : 'English'}</span>
    </button>
  )
}
