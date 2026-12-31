import { Link } from 'react-router'
import content from '../../content/site'
import { asset } from '../../data/assets'

export default function Promo({ text = content.promo }) {
  return (
    <section className="section">
                <div className="blue-bg">
                    <div className="w-layout-blockcontainer container-big w-container">
                        <div className="quality-grid-wraper">
                            <div className="quality-conetnt-wrap">
                                <div className="quality-title-wrap">
                                    <h3 className="left-heading">{text.leftHeading}</h3>
                                    <div id="w-node-_08e4e8dd-0301-6dfa-c59a-d44ff81b8534-1cfe9e8c" className="quality-sub-title">
                                        <p className="paragraph-large">{text.paragraphLarge}</p>
                                    </div>
                                </div>
                                <div className="quality-block-wrap">
                                    <div className="top-line"></div>
                                    <div className="bottom-text-wrap">
                                        <div className="quality-block">
                                            <div className="quality-block-title">
                                                <h2 className={`advanced-title${text.advancedTitle.startsWith('[') ? ' is-placeholder' : ''}`}>{text.advancedTitle}</h2>
                                                <img src={asset('69b7971eb732de7af4192547_+.svg')} loading="lazy" alt="" className="plas-icon" />
                                            </div>
                                            <p className="quality-subtext">{text.qualitySubtext}</p>
                                        </div>
                                        <div className="horizontal-line"></div>
                                        <div className="mission-text">{text.missionText}</div>
                                    </div>
                                    <div className="bottom-line"></div>
                                </div>
                                <Link to="/contact" className="blue-button-wrap w-inline-block">
                                    <div className="blue-arrow-wrapper">
                                        <img loading="lazy" src={asset('69b2648ae06f80ce2d66f62e_Calendar.svg')} alt="" className="arrow-img" />
                                    </div>
                                    <div className="button-text-wrapper">
                                        <div className="button-bule-text">{text.buttonBuleText}</div>
                                    </div>
                                    <div className="button-white-bg"></div>
                                </Link>
                            </div>
                            <div id="w-node-_762e1fa1-c7c6-810b-ea46-6f2a974f7cd1-1cfe9e8c" className="quality-left-image">
                                <div className="left-image-cloumn">
                                    <div className="top-blure-bg">
                                        <img src={asset('69b7a895058dec6293927b84_icon-trusted-profession.svg.svg')} loading="lazy" alt="" className="dimaond-image" />
                                        <div className="text-block-2">{text.textBlock2}<br />{text.textBlock22}{" "}</div>
                                    </div>
                                    <div className="professionals-image-wrap">
                                        <img src={asset('69b791c2df6fdccfaa76a4fe_Figure_→_care-image-2.jpg.avif')} loading="lazy" alt="" className="quality-image" />
                                        <div className="white-bg"></div>
                                    </div>
                                </div>
                                <div className="rt-corner-image">
                                    <img src={asset('69b7944aed114e6168bc3b72_Figure_→_care-image-1.jpg_1_.avif')} loading="lazy" alt="" className="dr-image" />
                                    <svg viewBox="0 0 152 152" className="round-image" role="img" aria-label={`${text.advancedTitle} ${text.qualitySubtext}`}>
                                      <circle cx="76" cy="76" r="76" fill="#266CFE" />
                                      <circle cx="76" cy="76" r="42" fill="none" stroke="rgb(255 255 255 / .5)" />
                                      <path id="badge-ring" fill="none" d="M76 19a57 57 0 1 1-.01 0" />
                                      <text fill="#fff" fontSize="12" fontWeight="600" dominantBaseline="middle">
                                        <textPath href="#badge-ring" textLength="354">{`${text.advancedTitle}+ ${text.qualitySubtext} • ${text.advancedTitle}+ ${text.qualitySubtext} •`}</textPath>
                                      </text>
                                      <path d="M68 84l16-16m-13 0h13v13" fill="none" stroke="#fff" strokeWidth="2" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}
