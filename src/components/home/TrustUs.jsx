import content from '../../content/site'
import SectionHeading from '../shared/SectionHeading'
import { asset } from '../../data/assets'

export default function TrustUs({ text = content.trustUs }) {
  return (
    <section className="section color">
                <div className="w-layout-blockcontainer container-big w-container">
                    <SectionHeading {...content.headings.trustUs} textVariant="services" />
                    <div className="reason-grid-wrap">
                        <div className="reason-image-wrap">
                            <div className="trusted-left-wrap">
                                <div className="trsut-dr-image">
                                    <img alt="" src={asset('69b4e2822de73b726a5b57e9_Mask_group_16_.avif')} loading="lazy" className="reason-image" />
                                </div>
                                <div className="green-content-wrap">
                                    <div className="green-content-title">
                                        <div className="green-inner-time">
                                            <img loading="lazy" src={asset('69b639070950627c7fb32847_Time_Square.svg')} alt="" />
                                        </div>
                                        <div className="green-time-wrap">
                                            <div className="date-text">{text.dateText}</div>
                                            <div className="time-text">{text.timeText}</div>
                                        </div>
                                    </div>
                                    <div className="trust-client-wrap">
                                        <div className="senior-client-image">
                                            <img loading="lazy" src={asset('69afc43530ac9618def8e00f_Group_18_1_.webp')} alt="" className="client-tiket-image" />
                                        </div>
                                        <div className="green-name-wrap">
                                            <div className="team-name-grren">{text.teamNameGrren}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="trust-content-wrap">
                                <img src={asset('card-family.svg')} loading="lazy" alt="" className="more-image" />
                                <div className="reason-inner-wrap">
                                    <img loading="lazy" src={asset('69b4d60765fdaa5078ad06d7_Mask_group_17_.avif')} alt="" className="reason-image" />
                                </div>
                            </div>
                        </div>
                        <div id="w-node-bbfa6042-fae0-578e-5dae-f85aa6b6387a-a6b6384c" className="reason-left-content">
                            <div className="reason-block">
                                <div className="trust-title">
                                    <div className="care-arrow-wrap">
                                        <img loading="lazy" src={asset('69b4d33b151d598554fc07c8_Simplification.svg')} alt="" className="care-image" />
                                    </div>
                                    <div className="care-title">{text.careTitle}</div>
                                </div>
                                <div className="crad-subtext">{text.cradSubtext}</div>
                            </div>
                            <div className="reason-block">
                                <div className="trust-title">
                                    <div className="care-arrow-wrap">
                                        <img loading="lazy" src={asset('69b61c9e08953b0691ecca8b_Simplification_1_.svg')} alt="" className="care-image" />
                                    </div>
                                    <div className="care-title">{text.careTitle2}</div>
                                </div>
                                <div className="crad-subtext">{text.cradSubtext2}</div>
                            </div>
                            <div className="reason-block">
                                <div className="trust-title">
                                    <div className="care-arrow-wrap">
                                        <img loading="lazy" src={asset('69b4d33b151d598554fc07c8_Simplification.svg')} alt="" className="care-image" />
                                    </div>
                                    <div className="care-title">{text.careTitle3}</div>
                                </div>
                                <div className="crad-subtext">{text.cradSubtext3}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}
