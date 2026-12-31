import BrandName from './BrandName'
import content from '../content/site'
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

export default function Footer({ text = content.footer }) {
  return (
    <footer className="footer">
                <div className="fotter-bg">
                    <div className="w-layout-blockcontainer container-big w-container">
                        <div className="footer-inner">
                            <div className="footer-left-block">
                                <Link to="/" className="footer-logo-link w-nav-brand">
                                    <img src={asset('logo-mark.svg')} alt="" className="brand-mark" />
<BrandName light />
                                </Link>
                                <div className="footer-form-wrap">
                                    <div className="from-title">{text.fromTitle}</div>
                                    <div className="footer-form-block w-form">
                                        <form id="Footer-form" name="email-form" onSubmit={handleFormSubmit} className="footer-form">
                                            <input className="footer-text-field w-input" maxLength={256} name="email" placeholder={text.placeholder} type="email" id="email" required/>
                                            <input type="submit" className="submit-button w-button" value=""/>
                                        </form>
                                        <div className="success-message-footer w-form-done">
                                            <div>{text.successMessageFooter}</div>
                                        </div>
                                        <div className="error-message-3 w-form-fail">
                                            <div>{text.errorMessage3}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="footer-grid">
                                <div id="w-node-_3e6e97ad-8899-3294-fe20-bac010eeebf3-10eeebde" className="footer-grid-content">
                                    <div className="footer-heading">{text.footerHeading}</div>
                                    <div className="footer-link-holder">
                                        <Link to="/" className="footer-link w-inline-block">
                                            <div>{text.footerLink}</div>
                                        </Link>
                                        <Link to="/about" className="footer-link w-inline-block">
                                            <div>{text.footerLink2}</div>
                                        </Link>
                                        <Link to="/services" className="footer-link w-inline-block">
                                            <div>{text.footerLink3}</div>
                                        </Link>
                                        <Link to="/contact" className="footer-link w-inline-block">
                                            <div>{text.footerLink4}</div>
                                        </Link>
                                        <Link to="/blogs" className="footer-link w-inline-block">
                                            <div>{text.footerLink5}</div>
                                        </Link>
                                    </div>
                                </div>
                                <div className="footer-grid-content">
                                    <div className="footer-heading">{text.footerHeading2}</div>
                                    <div className="footer-link-holder">
                                        <a href="https://Instagram.com" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>{text.footerLink6}</div>
                                        </a>
                                        <a href="https://LinkedIn.com" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>{text.footerLink7}</div>
                                        </a>
                                        <a href="https://www.facebook.com/people/Dr-Kamruls-Homoeopathic-Care/100054402435892/" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>{text.footerLink8}</div>
                                        </a>
                                        <a href="https://Twitter.com" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>{text.footerLink9}</div>
                                        </a>
                                        <a href="https://Pinterest.com" target="_blank" className="footer-link w-inline-block" rel="noreferrer">
                                            <div>{text.footerLink10}</div>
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
                                <div className="footer-contact-title">{text.footerContactTitle}</div>
                                <div className="contact-link-wrap">
                                    <img src={asset('69b2553c2402d1be55e6ebc8_Calling.svg')} loading="lazy" alt="" className="footer-icon"/>
                                    <a href={text.href} className="footer-contact-link">{text.footerContactLink}</a>
                                </div>
                            </div>
                            <div className="footer-contact-cover">
                                <div className="footer-contact-title">{text.footerContactTitle2}</div>
                                <div className="contact-link-wrap">
                                    <img src={asset('69b25991ca2c9cd1e7517f21_Calling.avif')} loading="lazy" alt="" className="footer-icon"/>
                                    <a href={text.href2} className="footer-contact-link">{text.footerContactLink2}</a>
                                </div>
                            </div>
                            <div className="footer-contact-cover">
                                <div className="footer-contact-title">{text.footerContactTitle3}</div>
                                <div className="contact-link-wrap">
                                    <img src={asset('69b25951044077e534c98600_Calling.avif')} loading="lazy" alt="" className="footer-icon"/>
                                    <a href="https://www.google.com/maps/search/?api=1&query=Shopna+Ambia+Mansion%2C+Chondipul+Point%2C+South+Surma%2C+Sylhet" target="_blank" className="footer-contact-link" rel="noreferrer">{text.footerContactLink3.map((line) => <span key={line} className="address-line">{line}</span>)}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="subscription-content">
                        <div className="w-layout-blockcontainer container-big w-container">
                            <div className="copyright-text-holder">
                                <div className="copyright-text">{text.copyrightText}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
  )
}
