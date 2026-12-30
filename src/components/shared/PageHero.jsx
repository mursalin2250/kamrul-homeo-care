import { asset } from '../../data/assets'

export default function PageHero({ title, text, textClassName = 'contact' }) {
  return (
    <section className="section hero">
      <div className="other-hero-bg">
        <img src={asset('69b66901b97f1144b3a7cb62_Group_1171276412.svg')} alt="" className="hero-corner" />
        <img src={asset('69b66923b0d030eeb2c97677_Group_1171276411.svg')} alt="" className="hero-corner-bottom" />
        <div className="w-layout-blockcontainer container-big w-container">
          <div className="hero-section-wrapper">
            <div className="hedaing-title-wrap">
              <h2 className="heading-title-wrap" data-reveal="">{title}</h2>
              <div className={['subetext-wrap', textClassName].filter(Boolean).join(' ')} data-reveal="">
                <p className="hero-subtext">{text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
