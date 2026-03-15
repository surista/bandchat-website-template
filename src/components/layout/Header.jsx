import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/shows', label: 'Shows' },
  { path: '/about', label: 'About' },
  { path: '/songs', label: 'Songs' },
  { path: '/archive', label: 'Archive' },
  { path: '/timeline', label: 'Timeline' },
  { path: '/media', label: 'Media' },
  { path: '/stats', label: 'Stats' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contact' },
];

function changeFontSize(delta) {
  const root = document.documentElement;
  const current = parseFloat(getComputedStyle(root).fontSize);
  const next = Math.min(Math.max(current + delta, 12), 24);
  root.style.fontSize = next + 'px';
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const headerClass = `header ${
    scrolled || menuOpen || !isHome ? 'header--solid' : 'header--transparent'
  }`;

  return (
    <>
      <header className={headerClass}>
        <div className="header__inner">
          <Link to="/" className="header__logo">
            <img src="/images/logos/FrozenAssetsLogoTransparentDropShadow%20(5).png" alt="Frozen Assets" className="header__logo-img" />
          </Link>
          <nav className="nav">
            {NAV_LINKS.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `nav__link ${isActive ? 'nav__link--active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="header__font-size">
            <button className="header__font-btn" onClick={() => changeFontSize(-1)} aria-label="Decrease font size">A-</button>
            <button className="header__font-btn" onClick={() => changeFontSize(1)} aria-label="Increase font size">A+</button>
          </div>

          <button
            className={`header__menu-btn ${menuOpen ? 'header__menu-btn--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}>
        {NAV_LINKS.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
