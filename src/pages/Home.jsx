import Marquee from '../components/shared/Marquee'
import content from '../content/site'
import SectionHeading from '../components/shared/SectionHeading'
import { useState } from 'react'
import { Link } from 'react-router'
import { asset } from '../data/assets'
import ServiceCard from '../components/ServiceCard'
import TrustUs from '../components/home/TrustUs'
import Promo from '../components/home/Promo'
import Testimonials from '../components/home/Testimonials'
import Contact from '../components/home/Contact'
import Faq from '../components/home/Faq'
import Blogs from '../components/home/Blogs'

export default function Home({ text = content.home }) {
  const [serviceIndex, setServiceIndex] = useState(0)

  const visibleServices = content.services.slice(serviceIndex, serviceIndex + 3)
  const servicePages = Math.ceil(content.services.length / 3)

  return (
    <div>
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
                          />
          </div>
          <div className="w-layout-blockcontainer container-big w-container">
            <div className="hero-title-holder">
              <div className="hero-grid-wrap">
                <div className="home-hero-title" />
              </div>
              <div className="hero-button-wraper">
                <h1 className="hero-heading">{text.heroHeading}{" "}<br />{text.heroHeading2}{" "}</h1>
                <div className="heading-sub-wrap">
                  <p className="hero-subtext left">{text.heroSubtext}{" "}</p>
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
                        <div className="button-inner-text">{text.buttonInnerText}</div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US + STATS */}
      <section className="section">
        <div className="w-layout-blockcontainer container-big w-container">
          <div className="about-title-wrap" data-animate>
            <div className="about-title">
              <h3 className="about-heading">{text.aboutHeading}</h3>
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
                <p className="marketing-text">{text.marketingText}<br />{text.marketingText2}</p>
              </div>
            </div>
            <div id="w-node-c69415e3-8e66-32a5-427d-98e0ba78e9ef-407e88c5" className="about-big-text">
              <div className="about-section-title">{text.aboutSectionTitle}{" "}</div>
            </div>
          </div>
          <div className="counter-liner" />
          <div className="counter-wraper" data-animate>
            {content.stats.map((s) => (
              <div key={s.t} className="two-layer-wrap">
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

      {/* OUR content.services */}
      <section className="section overflow">
        <div className="w-layout-blockcontainer container-big w-container">
          <SectionHeading {...content.headings.home} textVariant="services" data-animate />
          <div className="slider-wraper" data-animate>
            <div className="services-grid">
              {visibleServices.map((svc) => (
                <ServiceCard key={svc.num} svc={svc} />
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
      <Marquee label={content.marquee.label} backLabels={[content.marquee.label]} />

      <TrustUs />
      <Promo />
      <Testimonials />
      <Contact />
      <Faq />
      <Blogs />

    </div>
  )
}
