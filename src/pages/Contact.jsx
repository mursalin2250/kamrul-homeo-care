import DateField from '../components/shared/DateField'
import { t } from '../lib/lang'
import content from '../content/site'
import PageHero from '../components/shared/PageHero'
import { asset } from '../data/assets'
import Faq from '../components/home/Faq'

// No backend yet: show the Webflow error state instead of faking success.
function handleSubmit(event) {
  event.preventDefault()
  event.target.style.display = 'none'
  event.target.parentElement.querySelector('.w-form-fail').style.display = 'block'
}

export default function Contact({ text = content.contactPage }) {

  return (
    <div>
<PageHero {...content.heroes.contact} />
<section className="section">
<div className="w-layout-blockcontainer container-big w-container">
<div className="contact-form-block-wrap">
<div className="contact-lt-title">
<div className="contact-title-cover">
<h3 className="left-heading" data-reveal="">{text.leftHeading}</h3>
<div className="contact-subtext">
<p className="sub-text left" data-reveal="">{text.subText}</p>
</div>
</div>
<div className="contact-info-holder">
<div className="contact-inner-holder" data-reveal="">
<div className="contact-icon-image">
<img src={asset('69b66b7eb4a8c90b4f8a5603_Message.svg')} loading="lazy" alt="" className="contact-icon" />
</div>
<div className="contact-text-holder">
<div className="contact-text-title">{text.contactTextTitle}</div>
<a href={text.href} className="contact-link">{text.contactLink}</a>
</div>
</div>
<div className="contact-inner-holder" data-reveal="">
<div className="contact-icon-image">
<img src={asset('69b66d7adece13c7d9b5daed_Calling.svg')} loading="lazy" alt="" className="contact-icon" />
</div>
<div className="contact-text-holder">
<div className="contact-text-title">{text.contactTextTitle2}</div>
<a href={text.href2} className="contact-link">{text.contactLink2}</a>
</div>
</div>
</div>
</div>
<div id="w-node-_3c182693-9fe6-cb03-953f-738d8eb99c1f-1cfe9e91" className="form-block w-form">
<form id="wf-form-Name" name="wf-form-Name" className="contact-from" onSubmit={handleSubmit}>
<div className="get-title-wraper" data-reveal="">
<h4 className="get-title">{text.getTitle}</h4>
<div className="subetext-wrap">
<p className="from-subtext">{text.fromSubtext}</p>
</div>
</div>
<div className="from-row-copy" data-reveal="">
<div className="form-text-wrap">
<input className="contact-form-field w-input" maxLength="256" name="first-name" placeholder={text.placeholder} type="text" id="Full-Name" required />
</div>
<div className="form-text-wrap">
<input className="contact-form-field w-input" maxLength="256" name="last-name" placeholder={text.placeholder2} type="text" id="Name" required />
</div>
</div>
<div className="form-text-wrap" data-reveal="">
<input className="contact-form-field w-input" maxLength="256" name="email" placeholder={text.placeholder3} aria-label={text.placeholder3} type="email" required />
</div>
<div className="form-text-wrap" data-reveal="">
<input className="contact-form-field w-input" maxLength="20" name="phone" placeholder={text.placeholder4} aria-label={text.placeholder4} type="tel" required />
</div>
<div className="from-row-copy" data-reveal="">
<div className="form-text-wrap">
<select className="contact-form-field care-select w-select" name="care" aria-label={text.careDefault} defaultValue="">
<option value="">{text.careDefault}</option>
{content.services.map((s) => (
<option key={s.num} value={s.num}>{s.title}</option>
))}
</select>
</div>
<div className="form-text-wrap">
<DateField className="contact-form-field" label={text.datePlaceholder} />
</div>
</div>
<div className="form-button-wrap" data-reveal="">
<input type="submit" data-wait="Please wait..." className="from-submit-button w-button" value={text.value} />
</div>
</form>
<div className="success-message w-form-done">
<div className="success-text">{text.successText}</div>
</div>
<div className="error-message w-form-fail">
<div >
{t('Oops! Something went wrong while submitting the form.')}
</div>
</div>
</div>
</div>
</div>
</section>
<Faq
  items={content.faq.contact}
  intro={<p className="faq-ans-text" data-reveal="">{text.faqAnsText}</p>}
/>
    </div>
  )
}
