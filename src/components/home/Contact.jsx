import { asset } from '../../data/assets'

// No backend yet: show the Webflow error state instead of faking success.
function handleSubmit(event) {
  event.preventDefault()
  event.target.style.display = 'none'
  event.target.parentElement.querySelector('.w-form-fail').style.display = 'block'
}

export default function Contact() {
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
                                    <h3 className="from-title-text">Get In Touch</h3>
                                    <div className="from-mid-subtext">Reach out to our team and we’ll get back to you shortly.</div>
                                </div>
                                <div className="bottom-form-block w-form">
                                    <form id="wf-form-From" name="wf-form-From" onSubmit={handleSubmit} className="bottom-form">
                                        <input className="horizontal-input w-input" maxLength={256} name="name" placeholder="Full Name" type="text" id="name" />
                                        <input className="horizontal-input w-input" maxLength={256} name="email-2" placeholder="Email Address" type="email" id="email-2" required />
                                        <input className="horizontal-input w-input" maxLength={256} name="Text" placeholder="Booking Date" type="text" id="Text" required />
                                        <input type="submit" className="submit-button-2 w-button" value="Submit" />
                                    </form>
                                    <div className="bottom-success-message w-form-done">
                                        <div>Thank you! Your submission has been received!</div>
                                    </div>
                                    <div className="bottom-error-message w-form-fail">
                                        <div>Oops! Something went wrong while submitting the form.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}
