import { Link } from 'react-router'
import { asset } from '../data/assets'

function handleFormSubmit(e) {
  e.preventDefault()
  // Webflow forms do not work outside Webflow.
  // Keep structure; real submission would need a backend.
  const form = e.target
  const data = new FormData(form)
  console.warn('Form submission (no backend):', Object.fromEntries(data))
  // Show error state intentionally — do not fake success
  form.style.display = 'none'
  const fail = form.parentElement.querySelector('.w-form-fail')
  if (fail) fail.style.display = 'block'
}

export default function Footer() {
  return (
    <footer className="footer">
                <div className="fotter-bg">
                    <div className="w-layout-blockcontainer container-big w-container">
                        <div className="footer-inner">
                            <div className="footer-left-block">
                                <Link to="/" className="footer-logo-link w-nav-brand">
                                    <img loading="lazy" src={asset('69d0f99c0bf57297c1c2c122_Group_83.svg')} alt="" className="footer-logo-image"/>
                                </Link>
                                <div className="footer-form-wrap">
                                    <div className="from-title">Subscribe our newsletter</div>
                                    <div className="footer-form-block w-form">
                                        <form id="Footer-form" name="email-form" onSubmit={handleFormSubmit} className="footer-form">
                                            <input className="footer-text-field w-input" maxLength={256} name="email" placeholder="Enter your email address" type="email" id="email" required/>
                                            <input type="submit" className="submit-button w-button" value=""/>
                                        </form>
                                        <div className="success-message-footer w-form-done">
                                            <div>Thank you! Your submission has been received!</div>
                                        </div>
                                        <div className="error-message-3 w-form-fail">
                                            <div>Oops! Something went wrong while submitting the form.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="footer-grid">
                                <div id="w-node-_3e6e97ad-8899-3294-fe20-bac010eeebf3-10eeebde" className="footer-grid-content">
                                    <div className="footer-heading">Menus</div>
                                    <div className="footer-link-holder">
                                        <Link to="/" className="footer-link w-inline-block">
                                            <div>Home</div>
                                        </Link>
                                        <Link to="/about" className="footer-link w-inline-block">
                                            <div>About</div>
                                        </Link>
                                        <a href="/services" className="footer-link w-inline-block">
                                            <div>Service</div>
                                        </a>
                                        <a href="/pricing" className="footer-link w-inline-block">
                                            <div>Pricing</div>
                                        </a>
                                        <Link to="/blogs" className="footer-link w-inline-block">
                                            <div>Blogs</div>
                                        </Link>
                                    </div>
                                </div>
                                <div className="footer-grid-content">
                                    <div className="footer-heading">Templates</div>
                                    <div className="footer-link-holder">
                                        <Link to="/style-guide" className="footer-link w-inline-block">
                                            <div>Style Guide</div>
                                        </Link>
                                        <a href="/license" className="footer-link w-inline-block">
                                            <div>License</div>
                                        </a>
                                        <a href="/changelog" className="footer-link w-inline-block">
                                            <div>Changelog</div>
                                        </a>
                                        <a href="https://carenova-oly.webflow.io/401" className="footer-link w-inline-block">
                                            <div>Password</div>
                                        </a>
                                        <a href="https://carenova-oly.webflow.io/404" className="footer-link w-inline-block">
                                            <div>404</div>
                                        </a>
                                    </div>
                                </div>
                                <div className="footer-grid-content">
                                    <div className="footer-heading">Social Media</div>
                                    <div className="footer-link-holder">
                                        <a href="https://Instagram.com" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>Instagram</div>
                                        </a>
                                        <a href="https://LinkedIn.com" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>LinkedIn</div>
                                        </a>
                                        <a href="https://Facebook.com" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>Facebook</div>
                                        </a>
                                        <a href="https://Twitter.com" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>Twitter X</div>
                                        </a>
                                        <a href="https://Pinterest.com" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>Pinterest</div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-divider-wrap">
                        <div className="footer-top-line"></div>
                    </div>
                    <div className="w-layout-blockcontainer container-big w-container">
                        <div className="footer-inner-contact">
                            <div id="w-node-a71aab4b-d857-58f4-ff88-7a47c0e577a5-10eeebde" className="footer-contact-cover">
                                <div className="footer-contact-title">Call for support</div>
                                <div className="contact-link-wrap">
                                    <img src={asset('69b2553c2402d1be55e6ebc8_Calling.svg')} loading="lazy" alt="" className="footer-icon"/>
                                    <a href="tel:+1(234)567-890" className="footer-contact-link">+1 (234) 567-890</a>
                                </div>
                            </div>
                            <div className="footer-contact-cover">
                                <div className="footer-contact-title">Email Us</div>
                                <div className="contact-link-wrap">
                                    <img src={asset('69b25991ca2c9cd1e7517f21_Calling.avif')} loading="lazy" alt="" className="footer-icon"/>
                                    <a href="mailto:support@carenova.com" className="footer-contact-link">support@carenova.com</a>
                                </div>
                            </div>
                            <div className="footer-contact-cover">
                                <div className="footer-contact-title">Visit Us</div>
                                <div className="contact-link-wrap">
                                    <img src={asset('69b25951044077e534c98600_Calling.avif')} loading="lazy" alt="" className="footer-icon"/>
                                    <a href="https://maps.google.com/" target="_blank" className="footer-contact-link" rel="noreferrer">4517 Washington Ave. Manchester, Kentucky</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="subscription-content">
                        <div className="w-layout-blockcontainer container-big w-container">
                            <div className="copyright-text-holder">
                                <div className="copyright-text">
                                    © Template by <a href="https://webflow.com/templates/designers/flowoly" target="_blank" className="footer-text-link" rel="noreferrer">Flowoly</a>- Powered by{' '}
<a href="https://Webflow.com" target="_blank" className="footer-text-link" rel="noreferrer">
                                        <span className="link">Webflow </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
  )
}
