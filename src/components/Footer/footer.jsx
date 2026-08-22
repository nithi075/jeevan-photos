import { Link, useLocation, useNavigate } from 'react-router-dom'
import './footer.css'

const portfolioLinks = [
  { label: 'Portraits', path: '/portfolio?category=portraits' },
  { label: 'Pre Weddings', path: '/portfolio?category=pre' },
  { label: 'Tamil Weddings', path: '/portfolio?category=tamil' },
  { label: 'Telugu Weddings', path: '/portfolio?category=telugu' },
  { label: 'Brahmin Weddings', path: '/portfolio?category=brahmin' },
  { label: 'Christian Weddings', path: '/portfolio?category=christian' },
  { label: 'Muslim Weddings', path: '/portfolio?category=muslim' },
  { label: 'Engagement', path: '/portfolio?category=engage' },
]

export default function Footer() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleSectionClick = (e, targetId) => {
    e.preventDefault()

    if (location.pathname !== '/') {
      navigate('/')

      setTimeout(() => {
        const element = document.getElementById(targetId)

        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          })
        }
      }, 100)
    } else {
      const element = document.getElementById(targetId)

      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
    }
  }

  return (
    <footer className="footer">

      <div className="footer__top">

        {/* Logo */}
        <Link
          to="/"
          className="footer__logo"
          aria-label="Kothari Studio — Home"
        >
          <span className="footer__logo-text">
            KOTHARI
            <small>STUDIO</small>
          </span>
        </Link>

        {/* Navigation */}
        <nav
          className="footer__nav"
          aria-label="Footer navigation"
        >

          {/* Main Navigation */}
          <ul className="footer__nav-col">

            <li>
              <Link
                to="/"
                className="footer__link"
              >
                Home
              </Link>
            </li>

            <li>
              <a
                href="#about"
                className="footer__link"
                onClick={(e) =>
                  handleSectionClick(e, 'about')
                }
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#gallery"
                className="footer__link"
                onClick={(e) =>
                  handleSectionClick(e, 'gallery')
                }
              >
                Wedding Films
              </a>
            </li>

            <li>
              <a
                href="#testimonials"
                className="footer__link"
                onClick={(e) =>
                  handleSectionClick(e, 'testimonials')
                }
              >
                Testimonials
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="footer__link"
                onClick={(e) =>
                  handleSectionClick(e, 'contact')
                }
              >
                Contact
              </a>
            </li>

            <li>
              <Link
                to="/privacy-policy"
                className="footer__link"
              >
                Privacy Policy
              </Link>
            </li>

          </ul>

          {/* Portfolio Navigation */}
          <ul className="footer__nav-col">

            {portfolioLinks.map(({ label, path }) => (
              <li key={label}>
                <Link
                  to={path}
                  className="footer__link"
                >
                  {label}
                </Link>
              </li>
            ))}

          </ul>

        </nav>

        {/* Social + Contact */}
        <div className="footer__social">

          <p className="footer__social-label">
            Follow Our Stories
          </p>

          <div className="footer__social-icons">

            {/* Facebook */}
            <a
              href="https://www.facebook.com/"
              className="footer__social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kothari Studio on Facebook"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/"
              className="footer__social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kothari Studio on Instagram"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="5"
                  ry="5"
                />

                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />

                <line
                  x1="17.5"
                  y1="6.5"
                  x2="17.51"
                  y2="6.5"
                />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/"
              className="footer__social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kothari Studio on YouTube"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />

                <polygon
                  points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
                  fill="white"
                />
              </svg>
            </a>

          </div>

        

        

        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer__bottom">

        <p className="footer__copyright">
          © 2026 KOTHARI STUDIO. ALL RIGHTS RESERVED.
        </p>

        <p className="footer__tagline">
          Capturing Love. Preserving Memories.
        </p>

      </div>

    </footer>
  )
}