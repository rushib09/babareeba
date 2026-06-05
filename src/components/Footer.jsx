import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Footer.css';

const NAV = [
  { path: '/',        label: 'Home'    },
  { path: '/menu',    label: 'Menu'    },
  { path: '/events',  label: 'Events'  },
  { path: '/gallery', label: 'Gallery' },
  { path: '/contact', label: 'Contact' },
];

/* Inline SVG social icons (avoid lucide-react version issues) */
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4l16 16M4 20L20 4"/>
    <path d="M4 4l4.5 4.5M20 4l-4.5 4.5M4 20l6-6M20 20l-6-6"/>
  </svg>
);
const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__border" />

      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-line1">BA BA</span>
              <span className="footer__logo-line2">REEBA</span>
            </Link>
            <p className="footer__tagline">Premium Lounge Experience</p>
            <p className="footer__desc">
              Where every evening becomes an extraordinary memory.
              Crafted cocktails, live music, and an ambiance unlike any other.
            </p>
            <div className="footer__socials">
              <a id="footer-instagram" href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a id="footer-facebook" href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a id="footer-x" href="https://x.com" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="X (Twitter)">
                <XIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__nav">
              {NAV.map(({ path, label }) => (
                <li key={path}>
                  <Link to={path} className="footer__nav-link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer__col">
            <h4 className="footer__col-title">Visit Us</h4>
            <ul className="footer__info">
              <li className="footer__info-item">
                <MapPin size={15} className="footer__info-icon" />
                <span>123 Luxury Lane, Jubilee Hills,<br />Hyderabad, Telangana 500033</span>
              </li>
              <li className="footer__info-item">
                <Phone size={15} className="footer__info-icon" />
                <a href="tel:+914012345678">+91 40 1234 5678</a>
              </li>
              <li className="footer__info-item">
                <Mail size={15} className="footer__info-icon" />
                <a href="mailto:hello@babareeba.club">hello@babareeba.club</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="footer__col">
            <h4 className="footer__col-title">Hours</h4>
            <ul className="footer__hours">
              {[
                { day: 'Mon – Thu', time: '7 PM – 1 AM' },
                { day: 'Fri – Sat', time: '7 PM – 3 AM' },
                { day: 'Sunday',    time: '6 PM – 12 AM' },
              ].map(({ day, time }) => (
                <li key={day} className="footer__hours-item">
                  <Clock size={14} className="footer__info-icon" />
                  <div>
                    <span className="footer__hours-day">{day}</span>
                    <span className="footer__hours-time">{time}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-outline footer__reserve-btn">
              Reserve a Table
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-inner">
            <p className="footer__copy">
              © {new Date().getFullYear()} BA BA REEBA. All rights reserved.
            </p>
            <p className="footer__credit">
              Crafted with passion for premium experiences.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
