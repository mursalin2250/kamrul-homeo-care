import content from '../content/site'
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { asset } from '../data/assets'
import LanguageButton from './LanguageButton'
import BrandName from './BrandName'

export default function Navbar({ text = content.navbar }) {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Body scroll lock when mobile menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const isActive = (path) => pathname === path

  return (
    <div
      className={`navbar-main w-nav ${menuOpen ? 'w--open' : ''}`}
      role="banner"
      data-collapse="medium"
      data-duration="400"
    >
      <div className="w-layout-blockcontainer container-big w-container">
        <div className="navbar-wrapper-2">
          <Link to="/" className={`navbar-logo-link w-nav-brand ${isActive('/') ? 'w--current' : ''}`}>
            <img src={asset('logo-mark.svg')} alt="" className="brand-mark" />
            <BrandName />
          </Link>

          <nav
            role="navigation"
            className={`navbar-menu-2 w-nav-menu ${menuOpen ? 'w--nav-menu-open' : ''}`}
            style={
              menuOpen
                ? {
                    display: 'block',
                    transition: 'height 400ms ease',
                  }
                : undefined
            }
          >
            <div className="navbar-inner-menu-2">
              <Link
                to="/"
                className={`nav-link-text w-inline-block ${isActive('/') ? 'w--current' : ''}`}
              >
                <div className="nav-text">{text.navText}</div>
              </Link>
              <Link
                to="/about"
                className={`nav-link-text w-inline-block ${isActive('/about') ? 'w--current' : ''}`}
              >
                <div className="nav-text">{text.navText2}</div>
              </Link>
              <Link
                to="/services"
                className={`nav-link-text w-inline-block ${isActive('/services') ? 'w--current' : ''}`}
              >
                <div className="nav-text">{text.navText3}</div>
              </Link>

              <Link
                to="/blogs"
                className={`nav-link-text w-inline-block ${pathname.startsWith('/blogs') ? 'w--current' : ''}`}
              >
                <div className="nav-text">{text.navText5}</div>
              </Link>
              <Link
                to="/contact"
                aria-current={isActive('/contact') ? 'page' : undefined}
                className={`nav-link-text w-inline-block ${isActive('/contact') ? 'w--current' : ''}`}
              >
                <div className="nav-text">{text.navText6}</div>
              </Link>
            </div>
          </nav>

          <div id="w-node-_10f92b2f-53d1-39a4-678f-f8c492a0c25a-92a0c1e0" className="navbar-button-wrap">
            <div
              className={`navbar2-menu-button w-nav-button ${menuOpen ? 'w--open' : ''}`}
              onClick={() => setMenuOpen((v) => !v)}
              role="button"
              aria-label="menu"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setMenuOpen((v) => !v)
              }}
            >
              <div className="menu-icon-2">
                <div className="menu-cross-wrap">
                  <div className="menu-cross-line-01" />
                  <div className="menu-cross-line-02" />
                </div>
                <div className="menu-3-line-wrap">
                  <div className="menu-icon-line-top-2" />
                  <div className="menu-icon2-line-middle-2" />
                  <div className="menu-icon-line-bottom-2" />
                </div>
              </div>
            </div>
            <LanguageButton />
            <div className="desktop-btn-wrap">
              <Link to="/contact" className="nav-button w-inline-block">
                <div className="button-text">{text.buttonText}</div>
                <div className="button-blue-overlay" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
