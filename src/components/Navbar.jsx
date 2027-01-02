import React, { useState, useEffect, useContext } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import './Navbar.css';
import BookLink from './BookLink';
import Icon from './Icon';
import Logo from './Logo';
import { ThemeContext } from '../context/ThemeContext';

const LINKS = [
  { to: '/private-lessons', label: 'Lessons' },
  { to: '/highlights', label: 'Highlights' },
  { to: '/training', label: 'Training' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/#apps', label: 'Apps' },
  { to: '/contact', label: 'Contact' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const { pathname, key } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation, including to a section of the same page
  useEffect(() => setOpen(false), [pathname, key]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('scroll-locked');
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('scroll-locked');
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner container">
        <Link to="/" className="nav__brand">
          <Logo />
        </Link>

        <nav id="site-menu" className="nav__menu" aria-label="Main">
          <ul>
            {LINKS.map((link, i) => (
              <li key={link.to} style={{ '--i': i }}>
                {/* A section link is never the current page, so it gets no active state */}
                {link.to.includes('#') ? (
                  <Link to={link.to} className="nav__link">
                    {link.label}
                  </Link>
                ) : (
                  <NavLink to={link.to} className="nav__link">
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <BookLink className="btn nav__menu-cta" onClick={() => setOpen(false)}>
            Train with Colin <Icon name="arrow" />
          </BookLink>
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__icon-btn"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <Icon name={darkMode ? 'sun' : 'moon'} size={20} />
          </button>
          <BookLink className="btn nav__cta">Train with Colin</BookLink>
          <button
            type="button"
            className="nav__icon-btn nav__toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
