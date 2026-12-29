import { useState } from 'react'

const QUESTIONS = [
  { question: '1. Do I need an appointment before visiting?', answer: 'Yes, we recommend booking an appointment to reduce waiting time.' },
  { question: '2. What are your consultation hours?', answer: 'Yes, we recommend booking an appointment to reduce waiting time.' },
  { question: '3. Do you offer online consultations?', answer: 'Yes, we recommend booking an appointment to reduce waiting time.' },
  { question: '4. What should I bring to my appointment?', answer: 'Yes, we recommend booking an appointment to reduce waiting time.' },
  { question: '5. Do you accept health insurance?', answer: 'Yes, we recommend booking an appointment to reduce waiting time.' },
]

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section">
                <div className="w-layout-blockcontainer container-big w-container">
                    <div className="faq-ara-conetnt">
                        <div className="faq-left-conetnt">
                            <h3 className="left-heading">Frequently asked questions</h3>
                            <p className="faq-sub-text">Hear what our patients have to say about their experience with our care. Hear what our patients have to say about their</p>
                        </div>
                        <div className="faq-list">
  {QUESTIONS.map(({ question, answer }, index) => (
    <div key={question} className="faq-accordion">
      <button type="button" className="faq-title faq-toggle" aria-expanded={open === index}
        onClick={() => setOpen(open === index ? null : index)}>
        <div className="faq-heading">{question}</div>
        <div className="plus-minus">
          <div className="horizontal" />
          {open !== index && <div className="vertical" />}
        </div>
      </button>
      {open === index && (
        <div className="faq-answer"><p className="faq-ans-text">{answer}</p></div>
      )}
    </div>
  ))}
</div>
                    </div>
                </div>
            </section>
  )
}
