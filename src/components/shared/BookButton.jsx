import { Link } from 'react-router'
import { asset } from '../../data/assets'

export default function BookButton({ label, to = '/contact' }) {
  return (
    <Link className="blue-button-wrap w-inline-block" to={to}>
      <div className="blue-arrow-wrapper">
        <img loading="lazy" src={asset('69b2648ae06f80ce2d66f62e_Calendar.svg')} alt="" className="arrow-img" />
      </div>
      <div className="button-text-wrapper">
        <div className="button-bule-text">{label}</div>
      </div>
      <div className="button-white-bg" />
    </Link>
  )
}
