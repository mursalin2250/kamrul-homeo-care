import content from '../content/site'

// Always two lines, broken before "Homeopathic" in either language.
export default function BrandName({ light }) {
  const name = content.clinic.name
  const at = name.search(/Homeopathic|হোমিওপ্যাথিক/)
  return (
    <span className={light ? 'brand-name light' : 'brand-name'}>
      <span>{name.slice(0, at).trim()}</span>{' '}
      <span>{name.slice(at)}</span>
    </span>
  )
}
