import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

export default function StyleGuide() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.hero-heading', { opacity: 0, y: 36, duration: 0.9, ease: 'power3.out' })
  }, { scope: root })

  return (
    <div ref={root}>
      <section className="section">
        <div className="w-layout-blockcontainer container-big w-container" style={{ paddingTop: 120, paddingBottom: 100 }}>
          <div className="section-label">Style Guide</div>
          <h1 className="hero-heading" style={{ fontSize: 'clamp(40px, 8vw, 96px)' }}>
            Style Guide
          </h1>
          <p className="sub-text" style={{ maxWidth: 560, marginTop: 16 }}>
            Typography, colors, and components used across CareNova. Primary color #266cfe. Font:
            Onest 300–700.
          </p>
          <div style={{ marginTop: 48, display: 'grid', gap: 16 }}>
            <div style={{ height: 64, borderRadius: 16, background: '#266cfe' }} />
            <div style={{ height: 64, borderRadius: 16, background: '#0b122f' }} />
            <div style={{ height: 64, borderRadius: 16, background: '#f2f6fe', border: '1px solid #d3dae5' }} />
            <div style={{ height: 64, borderRadius: 16, background: '#e0ffe4' }} />
            <div style={{ height: 64, borderRadius: 16, background: '#daf5ff' }} />
          </div>
        </div>
      </section>
    </div>
  )
}
