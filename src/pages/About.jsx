import { useRef } from 'react'
import useSqueeze from '../lib/useSqueeze'
import SectionHeading from '../components/shared/SectionHeading'
import Marquee from '../components/shared/Marquee'
import BookButton from '../components/shared/BookButton'
import content from '../content/site'
import PageHero from '../components/shared/PageHero'
import { asset } from '../data/assets'
import TrustUs from '../components/home/TrustUs'

export default function About({ text = content.about }) {
  const missionRow = useRef(null)
  useSqueeze(missionRow)

  return (
    <div>
<PageHero {...content.heroes.about} textClassName="" />
<section className="section">
<div className="w-layout-blockcontainer container-big w-container">
<div className="about-title-wrap less">
<div id="w-node-_0b996b44-ecde-233e-340b-65b145891bd7-1cfe9e8d" className="about-title">
<h3 className="about-heading" data-reveal="">{text.aboutHeading}</h3>
</div>
<div id="w-node-_0b996b44-ecde-233e-340b-65b145891be4-1cfe9e8d" className="about-big-text" data-reveal="">
<h4 className="about-section-title">
{text.bigText}
</h4>
</div>
</div>
<div className="about-big-image-wrap">
<img className="about-big-image" src={asset('69ce405563facca2fbf81717_Mask_group_optimized.webp')} alt="" loading="lazy" data-reveal="" />
<img src={asset('card-appointment.svg')} loading="lazy" alt="" className="corner-image" data-reveal="" />
</div>
</div>
</section>
<section className="section">
<div className="w-layout-blockcontainer container-big w-container">
<SectionHeading title={text.headingTitle} text={text.subText} textVariant="mission" reveal="">
<div className="mission-button-wrap" data-reveal="">
<BookButton label={content.bookButton} />
</div>
</SectionHeading>
<div className="mission-container-wraper">
<div className="mission-grid-wraper" ref={missionRow}>
<div className="blue-box-wrap">
<img src={asset('69c3aadbc8dc45b550073ce7_Background.svg')} loading="lazy" alt="" className="layer-image" />
<div className="doctor-icon-wrap">
<img src={asset('69c3acea58623c0659949a2a_SVG.svg')} loading="lazy" alt="" className="doctor-icon" />
</div>
<div className="experienced-inner-wrap">
<div className="experienced-title">{text.experiencedTitle}</div>
<p className="experienced-subtext">{text.experiencedSubtext}</p>
</div>
</div>
<div className="mission-img-wrap">
<img src={asset('69c3a916bb05e790de5299c0_Mask_group_3_.svg')} loading="lazy" alt="" className="mission-img" />
</div>
<div id="w-node-_5579c18a-9984-7e03-eb3a-919a4e893835-1cfe9e8d" className="mission-mid-box">
<div className="mission-inner-wrap">
<div className="patient-text">{text.patientText}</div>
<div className="patient-subtext">{text.patientSubtext}</div>
</div>
<div className="client-inner-wrap">
<div className="clinet-image-mission">
<img loading="lazy" src={asset('69afc43530ac9618def8e009_Group_17.webp')} alt="" className="clinet-image-mission" />
</div>
<div className="clinet-image-mission">
<img loading="lazy" src={asset('69afc43530ac9618def8e00c_Group_19.webp')} alt="" className="client-tiket-image" />
</div>
<div className="clinet-image-mission">
<img loading="lazy" src={asset('69afc43530ac9618def8e00f_Group_18_1_.webp')} alt="" className="client-tiket-image" />
</div>
<div className="clinet-image-mission">
<img loading="lazy" src={asset('69c3a4c83d0c1ab3ca34591d_Margin.svg')} alt="" className="client-tiket-image" />
</div>
</div>
</div>
<div className="mission-img-rt">
<img src={asset('69c3b100b1112c4e226f2555_Mask_group_4_.webp')} loading="lazy" alt="" className="mission-img" />
</div>
<div className="dark-box-wrap">
<img src={asset('69c3b163478cf2bfce89c7c9_Background_1_.svg')} loading="lazy" alt="" className="layer-image" />
<div className="advanced-text">{text.advancedText}<br  />{text.advancedText2}<br  />{text.advancedText3}</div>
<div className="bottom-wrap">
<div className="round-color-wrap">
<div className="round-color">
</div>
<div className="round-color-02">
</div>
<div className="round-color _03">
<img src={asset('69dc6ed5bfcf5919c3100c65_Logo.svg')} loading="lazy" alt="" className="oly-image" />
</div>
</div>
<div className="focus-text">{text.focusText}</div>
</div>
</div>
</div>
<div className="mission-bottom-wraper">
<div className="client-inner-wrap-copy">
<div className="smarter-client-image">
<img loading="lazy" src={asset('69afc43530ac9618def8e009_Group_17.webp')} alt="" className="client-tiket-image" />
</div>
<div className="smarter-client-image">
<img loading="lazy" src={asset('69afc43530ac9618def8e00c_Group_19.webp')} alt="" className="client-tiket-image" />
</div>
<div className="smarter-client-image">
<img loading="lazy" src={asset('69afc43530ac9618def8e00f_Group_18_1_.webp')} alt="" className="client-tiket-image" />
</div>
</div>
<div className="smarter-text">{text.smarterText}</div>
</div>
</div>
</div>
</section>
<TrustUs />
<Marquee label={content.marquee.label} backLabels={content.marquee.aboutBack} />
<section className="section overflow">
<div className="w-layout-blockcontainer container-big w-container">
<div className="treatment-grid-wrap">
<div className="treatment-content">
<h3 className="left-heading" data-reveal="">{text.leftHeading}</h3>
<div className="subheading-wrap teatment">
<p className="sub-text left" data-reveal="">{text.subText2}<br  />

<br  />{text.text}</p>
</div>
<div className="visit-content-wrap">
<div className="visit-list-wrap">
<img src={asset('69b681335b43e75533130844_Simplification.svg')} loading="lazy" alt="" className="visit-icon" />
<div className="schedule-text">{text.scheduleText}</div>
</div>
<div className="visit-list-wrap">
<img src={asset('69b681335b43e75533130844_Simplification.svg')} loading="lazy" alt="" className="visit-icon" />
<div className="schedule-text">{text.scheduleText2}</div>
</div>
</div>
<div className="treatment-button-wrap">
<BookButton label={content.bookButton} />
</div>
</div>
<div className="treatment-image-wrap">
<div className="treatment-inner-wrap">
<img src={asset('69b7bee97468f39f02dff283_Mask_group.avif')} loading="lazy" alt="" className="treatment-image" />
<div className="award-araa">
<div className="award-iocn-wrap">
<img src={asset('69b8cc1f5d101d8430aac21b_Simplification.svg')} loading="lazy" alt="" className="award-icon" />
</div>
<div className="award-text-wrap">
<div className="award-text">{text.awardText}</div>
<div className="award-subtext">{text.awardSubtext}</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
    </div>
  )
}
