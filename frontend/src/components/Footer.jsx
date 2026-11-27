import { Link } from 'react-router-dom';
import { Heart, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="navbar-logo">
            <span className="logo-badge">
              <Heart size={16} fill="currentColor" />
            </span>
            <span className="logo-text">
              Gold<span className="logo-gold">Match</span>
            </span>
          </Link>
          <p className="footer-tagline">
            Meet new people, discover meaningful connections and create beautiful relationships.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/" className="footer-link">
            Home
          </Link>
          <Link to="/tech-stack" className="footer-link">
            Tech Stack
          </Link>
          <Link to="/about" className="footer-link">
            About
          </Link>
          <a href="mailto:hello@goldmatch.app" className="footer-link footer-contact">
            <Mail size={15} />
            Contact
          </a>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} GoldMatch. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
