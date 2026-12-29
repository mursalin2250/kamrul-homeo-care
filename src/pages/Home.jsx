import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { asset } from '../data/assets'
import LogoStrip from '../components/home/LogoStrip'
import TrustUs from '../components/home/TrustUs'
import Doctors from '../components/home/Doctors'
import Promo from '../components/home/Promo'
import Testimonials from '../components/home/Testimonials'
import Contact from '../components/home/Contact'
import Faq from '../components/home/Faq'
import Blogs from '../components/home/Blogs'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '01',
    title: 'General Consultation',
    text: 'Professional checkups and personalized medical advice designed to help better understand health receive the right care.',
    icon: '69afe9608a871489bfc425ac_Simplification_3_.svg',
  },
  {
    num: '02',
    title: 'Advanced Diagnostics',
    text: 'Our diagnostic center provides quick and reliable blood and imaging scans, helping make informed healthcare decisions.',
    icon: '69afe9608a871489bfc425ac_Simplification_3_.svg',
  },
  {
    num: '03',
    title: 'Preventive Care',
    text: 'Stay protected with immunizations, lifestyle, and preventive screenings to reduce long-term health care risks.',
    icon: '69afe9608a871489bfc425ac_Simplification_3_.svg',
  },
  {
    num: '04',
    title: 'Rehabilitation',
    text: 'Tailored therapy programs to enhance mobility, alleviate pain, of life — backed by certified physiotherapists.',
    icon: '69b0f86ee20b3d6bbaf5de2b_Simplification_7_.svg',
  },
  {
    num: '05',
    title: 'Emergency Care',
    text: 'Receive 24/7 medical care for urgent conditions. Our emergency team offers quick assessments, advanced treatments.',
    icon: '69afe9608a871489bfc425ac_Simplification_3_.svg',
  },
  {
    num: '06',
    title: 'Physiotherapy',
    text: 'Recover faster with personalized therapy programs designed to reduce pain, improve mobility, and restore strength.',
    icon: '69afe9608a871489bfc425ac_Simplification_3_.svg',
  },
]

export default function Home() {
  const root = useRef(null)
  const [serviceIndex, setServiceIndex] = useState(0)

  useGSAP(
    () => {
      // Ensure text is visible even if animation is skipped
      document.documentElement.classList.add('gsap-ready')

      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      heroTl.fromTo(
        '.hero-heading',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, delay: 0.1 }
      )
      heroTl.fromTo(
        '.hero-subtext',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9 },
        '-=0.6'
      )
      heroTl.fromTo(
        '.hero-button',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.5'
      )
      heroTl.fromTo(
        '.text-image',
        { opacity: 0 },
        { opacity: 1, duration: 1.2 },
        0.3
      )

      gsap.utils.toArray('[data-animate]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 48 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      })

      // Safety: if ScrollTrigger never fires for in-view items, reveal them
      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
    },
    { scope: root }
  )

  // Safety net: never leave content invisible after mount
  useEffect(() => {
    document.documentElement.classList.add('gsap-ready')
    const els = root.current?.querySelectorAll(
      '.hero-heading, .hero-subtext, .hero-button, .text-image, .heading-title, .sub-text, [data-animate]'
    )
    els?.forEach((el) => {
      el.style.visibility = 'visible'
      // only force opacity if still at 0 after a beat (animation may be mid-flight)
    })
    const t = setTimeout(() => {
      els?.forEach((el) => {
        const op = window.getComputedStyle(el).opacity
        if (op === '0') el.style.opacity = '1'
      })
      ScrollTrigger.refresh()
    }, 800)
    return () => clearTimeout(t)
  }, []) // force-reveal-safety

  const visibleServices = SERVICES.slice(serviceIndex, serviceIndex + 3)
  const servicePages = Math.ceil(SERVICES.length / 3)

  return (
    <div ref={root}>
      {/* HERO */}
      <section className="section home-hero">
        <div className="home-hero-bg">
          <div className="bottom-layer" />
          <img
            src={asset('69ce4b26c8d2be9ecf232461_Mask_group_2_optimized.webp')}
            loading="eager"
            alt=""
            className="hero-bg-image"
          />
          <img
            src={asset('69ce4a2858252e3c674c84d8_Mask_group_1_optimized.webp')}
            loading="eager"
            alt=""
            className="tab-image"
          />
          <div className="hero-content-wrap">
            <img
              src={asset('69ce2b7f997c79e0ca4d5ca8_Healthcare.svg')}
              loading="eager"
              alt=""
              className="text-image"
              style={{ opacity: 1 }}
            />
          </div>
          <div className="w-layout-blockcontainer container-big w-container">
            <div className="hero-title-holder">
              <div className="hero-grid-wrap">
                <div className="home-hero-title" />
              </div>
              <div className="hero-button-wraper">
                <h1 className="hero-heading">
                  Transforming <br />
                  Care Into Better Living
                </h1>
                <div className="heading-sub-wrap">
                  <p className="hero-subtext left">
                    We are proud to be a renowned center for specialized medical treatments.
                  </p>
                  <div className="hero-button">
                    <Link to="/contact" className="button-link-wrap w-inline-block">
                      <div className="arrow-wrapper">
                        <img
                          loading="lazy"
                          src={asset('69af973491d4921190f6a5b9_Calendar.svg')}
                          alt=""
                          className="arrow-img"
                        />
                      </div>
                      <div className="button-text-wrapper">
                        <div className="button-inner-text">Book Appointment</div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LogoStrip />

      {/* ABOUT US + STATS */}
      <section className="section">
        <div className="w-layout-blockcontainer container-big w-container">
          <div className="about-title-wrap" data-animate>
            <div className="about-title">
              <h3 className="about-heading">About Us</h3>
              <div className="client-wrap">
                <div className="client-inner-wrap">
                  <div className="clinet-image-wrap">
                    <img
                      loading="lazy"
                      src={asset('69afc43530ac9618def8e009_Group_17.webp')}
                      alt=""
                      className="client-tiket-image"
                    />
                  </div>
                  <div className="clinet-image-wrap">
                    <img
                      loading="lazy"
                      src={asset('69afc43530ac9618def8e00c_Group_19.webp')}
                      alt=""
                      className="client-tiket-image"
                    />
                  </div>
                  <div className="clinet-image-wrap">
                    <img
                      loading="lazy"
                      src={asset('69afc43530ac9618def8e00f_Group_18_1_.webp')}
                      alt=""
                      className="client-tiket-image"
                    />
                  </div>
                </div>
                <p className="marketing-text">Trusted by<br />Thousands</p>
              </div>
            </div>
            <div id="w-node-c69415e3-8e66-32a5-427d-98e0ba78e9ef-407e88c5" className="about-big-text">
              <div className="about-section-title">
                Your happiness is our mission. Our health and hospital policy outlines the strategies
                and practices technology companies use to meet their goals. These policies can
                differ based on the company&apos;s size, market position, and competition.
              </div>
            </div>
          </div>
          <div className="counter-liner" />
          <div className="counter-wraper" data-animate>
            {[
              { n: '25k+', t: 'Patients Treated' },
              { n: '98%', t: 'Patient Satisfaction' },
              { n: '24/7', t: 'Emergency Support' },
            ].map((s) => (
              <div key={s.n} className="two-layer-wrap">
                <div className="two-layer">
                  <div className="inner-layer">
                    <img
                      loading="lazy"
                      src={asset('69afd305414f034124f20e3d_Simplification_1_.svg')}
                      alt=""
                      className="layer-icon"
                    />
                  </div>
                </div>
                <div className="stat-container">
                  <h4 className="counter-number">{s.n}</h4>
                  <p className="counter-subtext">{s.t}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="section overflow">
        <div className="w-layout-blockcontainer container-big w-container">
          <div className="heading-wraper" data-animate>
            <h3 className="heading-title">Our Services</h3>
            <div className="subheading-wrap services">
              <p className="sub-text">
                Your happiness is our mission. Our health and hospital policy outlines the strategies
                and practices technology companies
              </p>
            </div>
          </div>
          <div className="slider-wraper" data-animate>
            <div className="services-grid">
              {visibleServices.map((svc) => (
                <a
                  key={svc.num}
                  href="#services"
                  className="slider-wrap w-inline-block"
                  onClick={(e) => e.preventDefault()}
                >
                  <div className="slider-inner-wrap">
                    <div className="slide-icon-wrap">
                      <div className="number-text">{svc.num}</div>
                      <div className="card-title-wrap">
                        <img
                          loading="lazy"
                          src={asset(svc.icon)}
                          alt=""
                          className="card-icon-image"
                        />
                        <div className="cart-title">{svc.title}</div>
                      </div>
                    </div>
                    <div className="service-liner" />
                    <div className="slider-content-wrap">
                      <p className="card-service-text">{svc.text}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <div className="services-dots">
              {Array.from({ length: servicePages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`service-dot ${i === Math.floor(serviceIndex / 3) ? 'active' : ''}`}
                  onClick={() => setServiceIndex(i * 3)}
                  aria-label={`Services page ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPOINTMENT MARQUEE */}
      <section className="section marquee">
        <div className="marquee-component">
          {/* Front green tilted band */}
          <div className="marquee-wrapper">
            <div className="logo-row-flex _02">
              <div className="logo-row-holder-2">
                <div className="logo-row-line marquee-track-scroll">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div id="w-node-_837aae6e-6f0b-8bee-4633-11db6cefcfde-6cefcfd9" key={i} className="logo-small-wrap">
                      <div className="marquee-text">Book your appointment today</div>
                      <img
                        loading="lazy"
                        src={asset('69afb45d9aae7b11c34c6486_Simplification_2_.svg')}
                        alt=""
                        className="marquee-image"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Back dark tilted band */}
          <div className="marquee-wrapper _02">
            <div className="logo-row-flex">
              <div className="logo-row-holder-2 _02">
                <div className="logo-row-line">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="marquee-text primary">
                      Book your appointment today
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustUs />
      <Doctors />
      <Promo />
      <Testimonials />
      <Contact />
      <Faq />
      <Blogs />

    </div>
  )
}
