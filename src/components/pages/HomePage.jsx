import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { usePublicApi } from '../../hooks/usePublicApi';
import { publicApi } from '../../services/api';

const HERO_IMAGES = [
  '/images/site/hero-1.webp',
  '/images/site/hero-2.webp',
  '/images/site/hero-3.webp',
  '/images/site/hero-4.webp',
  '/images/site/hero-5.webp',
];

export default function HomePage() {
  const { data: gigs } = usePublicApi(() => publicApi.getUpcomingGigs(), []);
  const { data: stats } = usePublicApi(() => publicApi.getStats(), []);
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = useCallback(() => {
    setCurrentImage(prev => (prev + 1) % HERO_IMAGES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextImage, 6000);
    return () => clearInterval(timer);
  }, [nextImage]);

  const nextGig = gigs?.[0];

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg">
          {HERO_IMAGES.map((src, i) => (
            <div
              key={src}
              className={`hero__bg-image ${i === currentImage ? 'hero__bg-image--active' : ''}`}
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
        </div>

        <div className="hero__content">
          <img
            src="/images/logos/FrozenAssetsLogoTransparentDropShadow%20(5).png"
            alt="Frozen Assets"
            className="hero__logo"
          />
          <div className="hero__eyebrow">Tokyo's Premier Classic Rock Covers Band</div>
          <p className="hero__subtitle">
            The anthems that defined a generation, delivered with raw energy on the
            stages of Tokyo. Every show is a celebration.
          </p>
          <div className="hero__actions">
            <Link to="/shows" className="btn btn--primary btn--lg">
              See Upcoming Shows
            </Link>
            <Link to="/about" className="btn btn--secondary btn--lg">
              Meet the Band
            </Link>
          </div>

          {nextGig && (
            <Link to={`/shows/${nextGig.id}`} className="next-gig-banner" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div>
                <div className="next-gig-banner__label">Next Show</div>
                <div className="next-gig-banner__title">{nextGig.title}</div>
                <div className="next-gig-banner__date">
                  {format(new Date(nextGig.date), 'EEEE, MMMM d')} at {nextGig.venue || 'TBA'}
                </div>
              </div>
              <span className="btn btn--primary btn--sm">Details &rarr;</span>
            </Link>
          )}
        </div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className="section">
          <div className="container">
            <div className="about-stats">
              {stats.totalGigs > 0 && (
                <div className="about-stat">
                  <div className="about-stat__number">{stats.totalGigs}</div>
                  <div className="about-stat__label">Shows Played</div>
                </div>
              )}
              {stats.totalSongs > 0 && (
                <div className="about-stat">
                  <div className="about-stat__number">{stats.totalSongs}</div>
                  <div className="about-stat__label">Songs</div>
                </div>
              )}
              {stats.totalMembers > 0 && (
                <div className="about-stat">
                  <div className="about-stat__number">{stats.totalMembers}</div>
                  <div className="about-stat__label">Members</div>
                </div>
              )}
              {stats.topVenues?.length > 0 && (
                <div className="about-stat">
                  <div className="about-stat__number">{stats.topVenues.length}</div>
                  <div className="about-stat__label">Venues</div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Shows Preview */}
      {gigs && gigs.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-secondary)' }}>
          <div className="container">
            <h2 className="section-title section-title--center">Upcoming Shows</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', maxWidth: 'var(--max-width-narrow)', margin: '0 auto' }}>
              {gigs.slice(0, 3).map(gig => (
                <Link
                  key={gig.id}
                  to={`/shows/${gig.id}`}
                  className="gig-card"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className="gig-card__date">
                    <div className="gig-card__month">{format(new Date(gig.date), 'MMM')}</div>
                    <div className="gig-card__day">{format(new Date(gig.date), 'd')}</div>
                    <div className="gig-card__weekday">{format(new Date(gig.date), 'EEE')}</div>
                  </div>
                  <div className="gig-card__info">
                    <div className="gig-card__title">{gig.title}</div>
                    {gig.venue && <div className="gig-card__venue">{gig.venue}</div>}
                    <div className="gig-card__meta">
                      <span>{format(new Date(gig.date), 'h:mm a')}</span>
                    </div>
                  </div>
                  <div className="gig-card__actions">
                    <span style={{ color: 'var(--text-muted)', fontSize: 'var(--text-lg)' }}>&rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
            {gigs.length > 3 && (
              <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
                <Link to="/shows" className="btn btn--secondary">View All Shows</Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title section-title--center">Want Us at Your Event?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto var(--space-xl)', fontSize: 'var(--text-lg)' }}>
            Corporate events, private parties, festivals, or your favorite bar.
            We bring the rock.
          </p>
          <Link to="/contact" className="btn btn--primary btn--lg">
            Book Frozen Assets
          </Link>
        </div>
      </section>
    </>
  );
}
