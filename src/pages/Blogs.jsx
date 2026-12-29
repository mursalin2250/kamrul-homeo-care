import { useRef } from 'react'
import { Link } from 'react-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const POSTS = [
  'Key Warning Signs You Should Always Notice',
  'Critical Warning Signs You Must Pay Attention To',
  'Essential Warning Signs You Can\'t Ignore',
  'Important Warning Signs You Should Be Aware Of',
  'Major Warning Signs That Demand Your Attention',
  'Notable Warning Signs You Should Take Seriously',
  'Significant Warning Signs You Should Recognize',
  'Vital Warning Signs You Should Never Overlook',
  '10 Early Warning Signs You Should Never Ignore',
]

export default function Blogs() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.hero-heading', { opacity: 0, y: 36, duration: 0.9, ease: 'power3.out' })
    gsap.utils.toArray('[data-animate]').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 32,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      })
    })
  }, { scope: root })

  return (
    <div ref={root}>
      <section className="section">
        <div className="w-layout-blockcontainer container-big w-container" style={{ paddingTop: 120, paddingBottom: 60 }}>
          <div className="section-label">Blogs</div>
          <h1 className="hero-heading" style={{ fontSize: 'clamp(40px, 8vw, 96px)' }}>
            Blogs & Insights
          </h1>
        </div>
      </section>
      <section className="section">
        <div className="w-layout-blockcontainer container-big w-container" style={{ paddingBottom: 100 }}>
          <div style={{ display: 'grid', gap: 24 }}>
            {POSTS.map((title, i) => (
              <div
                key={i}
                data-animate
                className="blog-card"
                style={{
                  padding: 24,
                  borderRadius: 20,
                  background: '#f2f6fe',
                  border: '1px solid #d3dae5',
                }}
              >
                <div className="blog-heading" style={{ fontWeight: 600, fontSize: 22 }}>
                  {title}
                </div>
                <p className="sub-text" style={{ marginTop: 8 }}>
                  Practical guidance from our clinicians on recognizing important health signals early.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
