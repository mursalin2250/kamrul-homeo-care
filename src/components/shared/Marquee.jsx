import { asset } from '../../data/assets'

export default function Marquee({ label, backLabels = [label] }) {
  return (
    <section className="section marquee">
      <div className="marquee-component">
        <div className="marquee-wrapper">
          <div className="logo-row-flex _02">
            <div className="logo-row-holder-2">
              <div className="logo-row-line marquee-track-scroll">
                {Array.from({ length: 10 }, (_, i) => (
                  <div key={i} className="logo-small-wrap">
                    <div className="marquee-text">{label}</div>
                    <img loading="lazy" src={asset('69afb45d9aae7b11c34c6486_Simplification_2_.svg')} alt="" className="marquee-image" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="marquee-wrapper _02">
          <div className="logo-row-flex">
            <div className="logo-row-holder-2 _02">
              <div className="logo-row-line">
                {Array.from({ length: 12 }, (_, i) => (
                  <div key={i} className="marquee-text primary">{backLabels[i % backLabels.length]}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
