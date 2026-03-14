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
                IG
              </a>
              <a href="https://www.facebook.com/profile.php?id=61556183608309" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Facebook">
                FB
              </a>
              <a href="https://www.youtube.com/playlist?list=PLmn2tft5nsEYnMfZBqGXeNRT6M2UDVPuD" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="YouTube">
                YT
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
