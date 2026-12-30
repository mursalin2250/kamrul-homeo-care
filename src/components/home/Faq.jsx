import content from '../../content/site'
import { useState } from 'react'

export default function Faq({ text = content.faqSection, items = content.faq.home, intro }) {
  const [open, setOpen] = useState(null)

  return (
    <section className="section">
                <div className="w-layout-blockcontainer container-big w-container">
                    <div className={`faq-ara-conetnt faq-centered`}>
                        <div className="faq-left-conetnt">
                            <h3 className="left-heading">{text.leftHeading}</h3>
                            {intro ?? <p className="faq-sub-text">{text.faqSubText}</p>}
                        </div>
                        <div className="faq-list">
  {items.map(({ question, answer }, index) => {
    const isOpen = open === index
    return (
      <div key={question} className={`faq-accordion${isOpen ? ' is-open' : ''}`}>
        <button type="button" className="faq-title faq-toggle" aria-expanded={isOpen}
          aria-controls={`faq-answer-${index}`} onClick={() => setOpen(isOpen ? null : index)}>
          <span className="faq-heading">{question}</span>
          <span className="plus-minus" aria-hidden="true">
            <span className="horizontal" />
            <span className="vertical" />
          </span>
        </button>
        <div id={`faq-answer-${index}`} className="faq-panel" inert={!isOpen}>
          <div className="faq-answer"><p className="faq-ans-text">{answer}</p></div>
        </div>
      </div>
    )
  })}
</div>
                    </div>
                </div>
            </section>
  )
}
