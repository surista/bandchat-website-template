import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import TriviaPopup from '../trivia/TriviaPopup';
import { useSiteConfig } from '../../context/SiteConfigContext';

function SetupPrompt() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      textAlign: 'center',
      fontFamily: 'Inter, system-ui, sans-serif',
      background: '#0a0a0a',
      color: '#f0f0f0',
    }}>
      <div>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>&#9835;</div>
        <h1 style={{ fontFamily: 'Oswald, sans-serif', fontSize: '2.5rem', marginBottom: '1rem' }}>
          BandChat Website Template
        </h1>
        <p style={{ color: '#b0b0b0', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.7 }}>
          This site hasn't been configured yet. Run the setup wizard to get started:
        </p>
        <code style={{
          display: 'inline-block',
          background: '#1a1a1a',
          border: '1px solid #333',
          padding: '0.75rem 1.5rem',
          borderRadius: '8px',
          fontSize: '1.1rem',
          color: '#ff3250',
        }}>
          npm run setup
        </code>
        <p style={{ color: '#808080', marginTop: '2rem', fontSize: '0.875rem' }}>
          Or edit site.config.js directly.
        </p>
      </div>
    </div>
  );
}

export default function Layout() {
  const config = useSiteConfig();

  if (config.band.name === 'Your Band Name') {
    return <SetupPrompt />;
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <main className="main" id="main-content">
        <Outlet />
      </main>
      <Footer />
      {config.features.trivia && <TriviaPopup />}
    </>
  );
}
