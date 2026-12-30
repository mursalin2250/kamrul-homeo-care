export default function SectionHeading({ title, text, variant = '', textVariant = '', titleClassName = '', reveal, children, ...rest }) {
  return (
    <div className={['heading-wraper', variant].filter(Boolean).join(' ')} {...rest}>
      <h3 className={['heading-title', titleClassName].filter(Boolean).join(' ')} data-reveal={reveal}>{title}</h3>
      <div className={['subheading-wrap', textVariant].filter(Boolean).join(' ')}>
        <p className="sub-text" data-reveal={reveal}>{text}</p>
      </div>
      {children}
    </div>
  )
}
