import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <h3>
              <span style={{ color: 'var(--color-red)' }}>Frozen</span> Assets
            </h3>
            <p>
              Tokyo's hardest-hitting classic rock covers band.
              Bringing the anthems that defined a generation to the stages of Japan.
            </p>
            <div className="footer__socials" style={{ marginTop: 'var(--space-lg)' }}>
              <a href="https://www.instagram.com/frozen_assets_band/" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61556183608309" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </a>
              <a href="https://www.youtube.com/playlist?list=PLmn2tft5nsEYnMfZBqGXeNRT6M2UDVPuD" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Navigate</h4>
            <div className="footer__links">
              <Link to="/shows" className="footer__link">Upcoming Shows</Link>
              <Link to="/songs" className="footer__link">Songs</Link>
              <Link to="/archive" className="footer__link">Gig Archive</Link>
              <Link to="/media" className="footer__link">Media</Link>
              <Link to="/blog" className="footer__link">Blog</Link>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Band</h4>
            <div className="footer__links">
              <Link to="/about" className="footer__link">About Us</Link>
              <Link to="/timeline" className="footer__link">Our Story</Link>
              <Link to="/stats" className="footer__link">Stats</Link>
              <Link to="/contact" className="footer__link">Book Us</Link>
              <Link to="/merch" className="footer__link">Merch</Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

export function FooterBar() {
  const year = new Date().getFullYear();

  return (
    <div className="footer-bar">
      <div className="footer-bar__inner">
        <img src="/images/logos/FrozenAssetsLogoTransparentDropShadow%20(5).png" alt="Frozen Assets" className="footer-bar__logo" />
        <span className="footer-bar__divider" />
        <Link to="/privacy" className="footer-bar__link">Privacy Policy</Link>
        <span className="footer-bar__divider" />
        <Link to="/cookies" className="footer-bar__link">Cookie Policy</Link>
        <span className="footer-bar__divider hide-mobile" />
        <span className="footer-bar__text hide-mobile">Feedback</span>
        <span className="footer-bar__divider" />
        <span className="footer-bar__text">&copy; {year} Frozen Assets</span>
        <span className="footer-bar__divider hide-mobile" />
        <span className="footer-bar__text hide-mobile">All rights reserved</span>
        <span className="footer-bar__divider hide-mobile" />
        <span className="footer-bar__version hide-mobile">v{__APP_VERSION__}</span>
      </div>
    </div>
  );
}
