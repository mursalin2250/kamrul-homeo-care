import { Link } from 'react-router'
import { asset } from '../data/assets'

export default function ServiceCard({ svc, to = '/services' }) {
  return (
    <Link to={to} className="slider-wrap w-inline-block">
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
    </Link>
  )
}
