import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { asset } from '../data/assets'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.hero-heading, .heading-title', {
      opacity: 0,
      y: 36,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.1,
    })
    gsap.utils.toArray('[data-animate]').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 40,
        duration: 0.85,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%' },
      })
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <section className="section">
        <div className="w-layout-blockcontainer container-big w-container" style={{ paddingTop: 120, paddingBottom: 80 }}>
          <div className="section-label">About</div>
          <h1 className="hero-heading" style={{ fontSize: 'clamp(40px, 8vw, 96px)' }}>
            About CareNova
          </h1>
          <p className="sub-text" style={{ maxWidth: 640, marginTop: 24 }} data-animate>
            CareNova is a modern healthcare provider focused on compassionate care, advanced
            diagnostics, and patient-first experiences for hospitals, clinics, and specialists.
          </p>
        </div>
      </section>
      <section className="section color">
        <div className="w-layout-blockcontainer container-big w-container" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <div data-animate>
            <h2 className="heading-title">Our Mission</h2>
            <p className="sub-text" style={{ maxWidth: 720, marginTop: 16 }}>
              Our mission is to empower you with the best information and tools to make the right
              decision for your loved one. We combine clinical excellence with a human touch.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
