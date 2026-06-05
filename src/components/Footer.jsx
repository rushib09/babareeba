import { Link } from 'react-router-dom';
import './Footer.css';

const ASSET_ROOT = 'https://www.babareeba.club/assets/';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/events', label: 'Career' },
  { to: '/contact', label: 'Contact' },
  { to: '/contact', label: 'Reservation' },
];

export default function Footer() {
  return (
    <footer className="bbr-footer">
      <div className="bbr-footer__brand">
        <img src={`${ASSET_ROOT}logo-Bybhg_qO.png`} alt="Ba Ba Reeba Logo" />
        <img src={`${ASSET_ROOT}BABA%20REEBA%20(2)-D5F2eb3D.png`} alt="BABA REEBA" />
      </div>

      <nav className="bbr-footer__links" aria-label="Footer navigation">
        {footerLinks.map((link) => (
          <Link key={`${link.to}-${link.label}`} to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="bbr-footer__bottom">
        <p>&copy; 2026 BA BA REEBA. ALL RIGHTS RESERVED.</p>
        <p>Designed by <a href="https://www.babareeba.club/" target="_blank" rel="noreferrer">PTS</a></p>
        <div>
          <a href="/contact">Privacy & Policy</a>
          <a href="/contact">Terms Of Services</a>
        </div>
      </div>
    </footer>
  );
}
