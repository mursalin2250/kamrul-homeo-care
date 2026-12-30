import content from '../../content/site'
import SectionHeading from '../shared/SectionHeading'
import { asset } from '../../data/assets'

export default function Doctors({ text = content.doctors }) {
  return (
    <section className="section overflow">
                <div className="w-layout-blockcontainer container-big w-container">
                    <SectionHeading {...content.headings.doctors} variant="team" textVariant="team" />
                    <div className="team-item-grid">
                        <div id="w-node-cc8e4c39-71e4-4bc0-18df-1b4085c81a6b-85c81a62" className="team-item _01">
                            <div className="team-image-wrap">
                                <img alt="" src={asset('69ce3e5c42228e14b2511a37_Mask_group_3_optimized.webp')} loading="lazy" className="team-image" />
                            </div>
                            <div className="bottpm-details-holder">
                                <div className="team-name">{text.teamName}</div>
                                <p className="job-position">{text.jobPosition}</p>
                            </div>
                        </div>
                        <div id="w-node-cc8e4c39-71e4-4bc0-18df-1b4085c81a73-85c81a62" className="team-item _02">
                            <div className="team-image-wrap">
                                <img alt="" src={asset('69ce3e64a3667d036b0a154b_Mask_group_4_optimized.webp')} loading="lazy" className="team-image" />
                            </div>
                            <div className="team-info-holder">
                                <div className="bottpm-details-holder">
                                    <h5 className="team-name">{text.teamName2}</h5>
                                    <p className="job-position">{text.jobPosition2}</p>
                                </div>
                            </div>
                        </div>
                        <div id="w-node-cc8e4c39-71e4-4bc0-18df-1b4085c81a7c-85c81a62" className="team-item _03">
                            <div className="team-image-wrap">
                                <img alt="" src={asset('69ce3ea0fa87e646f6a6f040_Mask_group_5_optimized.webp')} loading="lazy" className="team-image" />
                            </div>
                            <div className="team-info-holder">
                                <div className="bottpm-details-holder">
                                    <h5 className="team-name">{text.teamName3}</h5>
                                    <p className="job-position">{text.jobPosition3}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}
