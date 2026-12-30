import content from '../content/site'

// Two lines: the break falls before "Homeopathic" in either language.
export default function BrandName({ light = false }) {
  const [first, second] = content.clinic.name.split(/\s+(?=Homeopathic|হোমিও)/)
  return (
    <span className={`brand-name${light ? ' light' : ''}`}>
      <span>{first}</span> <span>{second}</span>
    </span>
  )
}
