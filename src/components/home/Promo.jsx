import { asset } from '../../data/assets'

export default function Promo() {
  return (
    <section className="section">
                <div className="blue-bg">
                    <div className="w-layout-blockcontainer container-big w-container">
                        <div className="quality-grid-wraper">
                            <div className="quality-conetnt-wrap">
                                <div className="quality-title-wrap">
                                    <h3 className="left-heading">Experience an exciting new chapter</h3>
                                    <div id="w-node-_08e4e8dd-0301-6dfa-c59a-d44ff81b8534-1cfe9e8c" className="quality-sub-title">
                                        <p className="paragraph-large">Inside each of our communities you will find that every detail has been thoughtfully designed to help you live your best life one filled with renewed opportunity, strengthened relationships and joy.</p>
                                    </div>
                                </div>
                                <div className="quality-block-wrap">
                                    <div className="top-line"></div>
                                    <div className="bottom-text-wrap">
                                        <div className="quality-block">
                                            <div className="quality-block-title">
                                                <h2 className="advanced-title">40</h2>
                                                <img src={asset('69b7971eb732de7af4192547_+.svg')} loading="lazy" alt="" className="plas-icon" />
                                            </div>
                                            <p className="quality-subtext">Years of experience</p>
                                        </div>
                                        <div className="horizontal-line"></div>
                                        <div className="mission-text">Our mission is to empower you withthe best information and tools tomake the right decision for your loved one</div>
                                    </div>
                                    <div className="bottom-line"></div>
                                </div>
                                <a href="/contact" className="blue-button-wrap w-inline-block">
                                    <div className="blue-arrow-wrapper">
                                        <img loading="lazy" src={asset('69b2648ae06f80ce2d66f62e_Calendar.svg')} alt="" className="arrow-img" />
                                    </div>
                                    <div className="button-text-wrapper">
                                        <div className="button-bule-text">Book Appointment</div>
                                    </div>
                                    <div className="button-white-bg"></div>
                                </a>
                            </div>
                            <div id="w-node-_762e1fa1-c7c6-810b-ea46-6f2a974f7cd1-1cfe9e8c" className="quality-left-image">
                                <div className="left-image-cloumn">
                                    <div className="top-blure-bg">
                                        <img src={asset('69b7a895058dec6293927b84_icon-trusted-profession.svg.svg')} loading="lazy" alt="" className="dimaond-image" />
                                        <div className="text-block-2">
                                            Trusted 5K Medical<br />Professionals
                                        </div>
                                    </div>
                                    <div className="professionals-image-wrap">
                                        <img src={asset('69b791c2df6fdccfaa76a4fe_Figure_→_care-image-2.jpg.avif')} loading="lazy" alt="" className="quality-image" />
                                        <div className="white-bg"></div>
                                    </div>
                                </div>
                                <div className="rt-corner-image">
                                    <img src={asset('69b7944aed114e6168bc3b72_Figure_→_care-image-1.jpg_1_.avif')} loading="lazy" alt="" className="dr-image" />
                                    <img src={asset('69b795427c54be58c5de3079_Group_35.svg')} loading="lazy" alt="" className="round-image" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}
