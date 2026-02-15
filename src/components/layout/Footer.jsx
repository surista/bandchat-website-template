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
              <a href="https://instagram.com/frozenassetstokyo" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Instagram">
                IG
              </a>
              <a href="https://tiktok.com/@frozenassetstokyo" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="TikTok">
                TT
              </a>
              <a href="https://facebook.com/frozenassetstokyo" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Facebook">
                FB
              </a>
              <a href="https://youtube.com/@frozenassetstokyo" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="YouTube">
                YT
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Navigate</h4>
            <div className="footer__links">
              <Link to="/shows" className="footer__link">Upcoming Shows</Link>
              <Link to="/archive" className="footer__link">Gig Archive</Link>
              <Link to="/setlists" className="footer__link">Setlists</Link>
              <Link to="/media" className="footer__link">Media</Link>
              <Link to="/blog" className="footer__link">Blog</Link>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Band</h4>
            <div className="footer__links">
              <Link to="/about" className="footer__link">About Us</Link>
              <Link to="/timeline" className="footer__link">Our Story</Link>
              <Link to="/community" className="footer__link">Community</Link>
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
        <span className="footer-bar__brand">Frozen Assets</span>
        <span className="footer-bar__divider" />
        <Link to="/privacy" className="footer-bar__link">Privacy Policy</Link>
        <span className="footer-bar__divider" />
        <Link to="/cookies" className="footer-bar__link">Cookie Policy</Link>
        <span className="footer-bar__divider" />
        <a href="mailto:feedback@frozen-assets.band" className="footer-bar__link">Feedback</a>
        <span className="footer-bar__divider" />
        <span className="footer-bar__text">&copy; {year} Frozen Assets</span>
        <span className="footer-bar__divider" />
        <span className="footer-bar__text">All rights reserved</span>
        <span className="footer-bar__divider" />
        <span className="footer-bar__version">v{__APP_VERSION__}</span>
      </div>
    </div>
  );
}
