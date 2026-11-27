import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/tech-stack', label: 'Tech Stack' },
  { to: '/about', label: 'About' },
  { to: '/discover', label: 'Discover' },
  { to: '/matches', label: 'Matches' },
  { to: '/messages', label: 'Messages' },
  { to: '/profile', label: 'My Profile' }
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="navbar-wrapper">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-badge">
            <Heart size={18} fill="currentColor" />
          </span>
          <span className="logo-text">
            Gold<span className="logo-gold">Match</span>
          </span>
        </Link>

        <nav className={`navbar-links ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={closeMenu}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/discover" className="btn btn-gold nav-cta-mobile" onClick={closeMenu}>
            Get Started
          </Link>
        </nav>

        <div className="navbar-actions">
          <Link to="/discover" className="btn btn-gold nav-cta-desktop">
            Get Started
          </Link>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
