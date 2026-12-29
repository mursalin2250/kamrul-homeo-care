import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

function handleSubmit(e) {
  e.preventDefault()
  const form = e.target
  form.style.display = 'none'
  const fail = form.parentElement.querySelector('.w-form-fail')
  if (fail) fail.style.display = 'block'
  console.warn('Contact form submitted (no backend)')
}

export default function Contact() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.hero-heading', { opacity: 0, y: 36, duration: 0.9, ease: 'power3.out' })
  }, { scope: root })

  return (
    <div ref={root}>
      <section className="section">
        <div className="w-layout-blockcontainer container-big w-container" style={{ paddingTop: 120, paddingBottom: 80 }}>
          <div className="section-label">Contact</div>
          <h1 className="hero-heading" style={{ fontSize: 'clamp(40px, 8vw, 96px)' }}>
            Get In Touch
          </h1>
          <p className="sub-text" style={{ maxWidth: 560, marginTop: 16 }}>
            Call for support at +1 (234) 567-890 or email support@carenova.com. Visit us at 4517
            Washington Ave. Manchester, Kentucky.
          </p>

          <div className="w-form" style={{ marginTop: 40, maxWidth: 480 }}>
            <form name="contact-form" onSubmit={handleSubmit}>
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Name</label>
              <input
                className="w-input"
                type="text"
                name="name"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: '1px solid #d3dae5',
                  marginBottom: 16,
                }}
              />
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Email</label>
              <input
                className="w-input"
                type="email"
                name="email"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: '1px solid #d3dae5',
                  marginBottom: 16,
                }}
              />
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Message</label>
              <textarea
                className="w-input"
                name="message"
                required
                rows={5}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: '1px solid #d3dae5',
                  marginBottom: 16,
                }}
              />
              <button
                type="submit"
                className="w-button"
                style={{
                  background: '#266cfe',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 50,
                  padding: '14px 28px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Send Message
              </button>
            </form>
            <div className="w-form-done" style={{ display: 'none' }}>
              <div>Thank you! Your submission has been received!</div>
            </div>
            <div className="w-form-fail" style={{ display: 'none', marginTop: 16, color: '#b00020' }}>
              <div>Oops! Something went wrong while submitting the form.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
