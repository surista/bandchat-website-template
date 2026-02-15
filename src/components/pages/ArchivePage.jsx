import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { usePublicApi } from '../../hooks/usePublicApi';
import { publicApi } from '../../services/api';
import '../../../styles/pages/archive.css';

export default function ArchivePage() {
  const { data: gigs, loading, error } = usePublicApi(() => publicApi.getGigArchive(), []);

  // Group by year
  const gigsByYear = {};
  if (gigs) {
    for (const gig of gigs) {
      const year = new Date(gig.date).getFullYear();
      if (!gigsByYear[year]) gigsByYear[year] = [];
      gigsByYear[year].push(gig);
    }
  }

  const years = Object.keys(gigsByYear).sort((a, b) => b - a);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero__title">Gig Archive</h1>
          <p className="page-hero__subtitle">
            Every show we've ever played
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          {loading && <div className="loading"><div className="loading-spinner" /></div>}
          {error && <div className="error-message">Failed to load archive</div>}

          {gigs && gigs.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-4xl)', color: 'var(--text-muted)' }}>
              No past shows yet. The journey begins!
            </div>
          )}

          {years.map(year => (
            <div key={year}>
              <h2 className="archive-year">{year}</h2>
              <div className="archive-list">
                {gigsByYear[year].map(gig => {
                  const thumb = gig.media?.find(m => m.type === 'image');
                  return (
                    <Link key={gig.id} to={`/shows/${gig.id}`} className="archive-gig">
                      {thumb && (
                        <img src={thumb.url} alt="" className="archive-gig__thumb" loading="lazy" />
                      )}
                      <div>
                        <div className="archive-gig__date">
                          {format(new Date(gig.date), 'MMM d')}
                        </div>
                        <div className="archive-gig__title">{gig.title}</div>
                        {gig.venue && <div className="archive-gig__venue">{gig.venue}</div>}
                        <div className="archive-gig__meta">
                          {gig.setlists?.length > 0 && <span>{gig.setlists.reduce((n, gs) => n + (gs.setlist?.songs?.length || 0), 0)} songs</span>}
                          {gig.media?.length > 0 && <span>{gig.media.length} media</span>}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
