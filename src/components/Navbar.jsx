import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const ASSET_ROOT = 'https://www.babareeba.club/assets/';
const logo = `${ASSET_ROOT}logo-Bybhg_qO.png`;
const title = `${ASSET_ROOT}BABA%20REEBA%20(2)-D5F2eb3D.png`;

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
  { href: '/contact', label: 'Reservation' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="bbr-nav">
        <Link className="bbr-nav__logo" to="/" aria-label="BA BA REEBA home" onClick={() => setOpen(false)}>
          <img src={logo} alt="Babareeba Logo" />
        </Link>
        <button
          className={`bbr-nav__trigger ${open ? 'is-open' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className={`bbr-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="bbr-menu__inner">
          <img className="bbr-menu__title" src={title} alt="BA BA REEBA" />
          <nav className="bbr-menu__links" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <Link key={`${item.href}-${item.label}`} to={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
