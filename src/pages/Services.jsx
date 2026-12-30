import content from '../content/site'
import PageHero from '../components/shared/PageHero'
import { asset } from '../data/assets'
import ServiceCard from '../components/ServiceCard'
import TrustUs from '../components/home/TrustUs'
import Contact from '../components/home/Contact'
import Faq from '../components/home/Faq'

export default function Services() {

  return (
    <div>
      <PageHero {...content.heroes.services} />

      <section className="section services-page">
        <div className="w-layout-blockcontainer container-big w-container">
          <div className="services-grid">
            {content.services.map((svc) => (
              <ServiceCard key={svc.num} svc={svc} to="/contact" />
            ))}
          </div>
        </div>
      </section>

      <TrustUs />
      <Contact />
      <Faq />
    </div>
  )
}
