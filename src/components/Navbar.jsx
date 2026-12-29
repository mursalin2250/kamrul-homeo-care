import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import { asset } from '../data/assets'

const DROPDOWN_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/blogs', label: 'Blogs' },
  { to: '/contact', label: 'Contact' },
  { to: '/style-guide', label: 'Style Guide' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)
  const closeTimer = useRef(null)

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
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

  const openDropdown = () => {
    clearTimeout(closeTimer.current)
    setDropdownOpen(true)
  }
  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 200)
  }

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
            <img
              loading="eager"
              src={asset('69d0f635db58e9a9561b5220_Group_82.svg')}
              alt=""
              className="logo-image"
            />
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
                <div className="nav-text">Home</div>
              </Link>
              <Link
                to="/about"
                className={`nav-link-text w-inline-block ${isActive('/about') ? 'w--current' : ''}`}
              >
                <div className="nav-text">About</div>
              </Link>
              {/* Service — no page available; keep as non-navigating for now */}
              <span className="nav-link-text w-inline-block" style={{ cursor: 'default', opacity: 0.6 }}>
                <div className="nav-text">Service</div>
              </span>

              {/* Pages dropdown */}
              <div
                className={`navbar-menu-dropdown w-dropdown ${dropdownOpen ? 'w--open' : ''}`}
                ref={dropdownRef}
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
              >
                <div
                  className="navbar-dropdwn-toggle-2 w-dropdown-toggle"
                  onClick={() => setDropdownOpen((v) => !v)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setDropdownOpen((v) => !v)
                  }}
                >
                  <div className="nav-text">Pages</div>
                  <div className="dropdown-chevron w-embed">
                    <svg width="100%" height="100%" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M2.55806 6.29544C2.46043 6.19781 2.46043 6.03952 2.55806 5.94189L3.44195 5.058C3.53958 4.96037 3.69787 4.96037 3.7955 5.058L8.00001 9.26251L12.2045 5.058C12.3021 4.96037 12.4604 4.96037 12.5581 5.058L13.4419 5.94189C13.5396 6.03952 13.5396 6.19781 13.4419 6.29544L8.17678 11.5606C8.07915 11.6582 7.92086 11.6582 7.82323 11.5606L2.55806 6.29544Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </div>
                <nav
                  className={`navbar-dropdown-list-2 w-dropdown-list ${dropdownOpen ? 'w--open' : ''}`}
                  style={dropdownOpen ? { display: 'block' } : undefined}
                >
                  <div className="dropdown-list-wrap">
                    {DROPDOWN_LINKS.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className={`dropdown-link w-dropdown-link ${isActive(link.to) ? 'w--current' : ''}`}
                        onClick={() => setDropdownOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </nav>
              </div>

              <Link
                to="/blogs"
                className={`nav-link-text w-inline-block ${isActive('/blogs') ? 'w--current' : ''}`}
              >
                <div className="nav-text">Blogs</div>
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
            <div className="desktop-btn-wrap">
              <Link to="/contact" className="nav-button w-inline-block">
                <div className="button-text">Contact Us</div>
                <div className="button-blue-overlay" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
