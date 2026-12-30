import content from '../../content/site'
import { asset } from '../../data/assets'

// No backend yet: show the Webflow error state instead of faking success.
function handleSubmit(event) {
  event.preventDefault()
  event.target.style.display = 'none'
  event.target.parentElement.querySelector('.w-form-fail').style.display = 'block'
}

export default function Contact({ text = content.contactForm }) {
  return (
    <section className="section">
                <div className="bg-layout">
                    <div className="inner-image-wrap">
                        <div className="bottom-from-layout"></div>
                        <img src={asset('69ce405563facca2fbf81717_Mask_group_optimized.webp')} loading="lazy" alt="" className="image-bg" />
                    </div>
                    <div className="bottom-from-wrap">
                        <div className="w-layout-blockcontainer container-big w-container">
                            <div className="from-bg">
                                <div className="from-wraper">
                                    <h3 className="from-title-text">{text.fromTitleText}</h3>
                                    <div className="from-mid-subtext">{text.fromMidSubtext}</div>
                                </div>
                                <div className="bottom-form-block w-form">
                                    <form id="wf-form-From" name="wf-form-From" onSubmit={handleSubmit} className="bottom-form">
                                        <input className="horizontal-input w-input" maxLength={256} name="name" placeholder={text.placeholder} type="text" id="name" />
                                        <input className="horizontal-input w-input" maxLength={256} name="contact" placeholder={text.placeholder2} type="text" id="contact" required />
                                        <input className="horizontal-input w-input" maxLength={256} name="Text" placeholder={text.placeholder3} type="text" id="Text" required />
                                        <input type="submit" className="submit-button-2 w-button" value={text.value} />
                                    </form>
                                    <div className="bottom-success-message w-form-done">
                                        <div>{text.bottomSuccessMessage}</div>
                                    </div>
                                    <div className="bottom-error-message w-form-fail">
                                        <div>{text.bottomErrorMessage}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}
