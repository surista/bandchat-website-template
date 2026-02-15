import { useParams, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { usePublicApi } from '../../hooks/usePublicApi';
import { publicApi } from '../../services/api';

export default function GigDetailPage() {
  const { id } = useParams();
  const { data: gig, loading, error } = usePublicApi(() => publicApi.getGig(id), [id]);

  if (loading) return <div className="loading" style={{ paddingTop: 'var(--space-4xl)' }}><div className="loading-spinner" /></div>;
  if (error) return <div className="error-message" style={{ paddingTop: 'var(--space-4xl)' }}>Gig not found</div>;
  if (!gig) return null;

  const date = new Date(gig.date);
  const isPast = date < new Date();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="badge badge--red" style={{ marginBottom: 'var(--space-md)' }}>
            {isPast ? 'Past Show' : 'Upcoming Show'}
          </div>
          <h1 className="page-hero__title">{gig.title}</h1>
          <p className="page-hero__subtitle">
            {format(date, 'EEEE, MMMM d, yyyy')} {gig.venue && `at ${gig.venue}`}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          {/* Details */}
          <div className="card" style={{ marginBottom: 'var(--space-xl)' }}>
            <div className="card__body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-lg)' }}>
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--space-xs)' }}>Date & Time</div>
                <div style={{ fontSize: 'var(--text-lg)', fontWeight: 600 }}>{format(date, 'MMM d, yyyy')}</div>
                <div style={{ color: 'var(--text-secondary)' }}>{format(date, 'h:mm a')}</div>
              </div>
              {gig.venue && (
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--space-xs)' }}>Venue</div>
                  <div style={{ fontSize: 'var(--text-lg)', fontWeight: 600 }}>{gig.venue}</div>
                  {gig.address && <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>{gig.address}</div>}
                </div>
              )}
              <div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--space-xs)' }}>Status</div>
                <span className={`badge ${gig.status === 'COMPLETED' ? 'badge--amber' : 'badge--red'}`}>{gig.status}</span>
              </div>
            </div>
          </div>

          {gig.notes && (
            <div style={{ marginBottom: 'var(--space-2xl)' }}>
              <h3 style={{ marginBottom: 'var(--space-md)' }}>Details</h3>
              <p style={{ lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{gig.notes}</p>
            </div>
          )}

          {/* Attendees */}
          {gig.attendees?.length > 0 && (
            <div style={{ marginBottom: 'var(--space-2xl)' }}>
              <h3 style={{ marginBottom: 'var(--space-md)' }}>Lineup</h3>
              <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
                {gig.attendees.filter(a => a.status === 'ATTENDING').map((a, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', background: 'var(--bg-card)', padding: 'var(--space-sm) var(--space-md)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    {a.bandMember?.imageUrl ? (
                      <img src={a.bandMember.imageUrl} alt="" style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-xs)' }}>
                        {a.bandMember?.name?.charAt(0)}
                      </div>
                    )}
                    <span style={{ fontSize: 'var(--text-sm)' }}>{a.bandMember?.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Setlists */}
          {gig.setlists?.length > 0 && (
            <div style={{ marginBottom: 'var(--space-2xl)' }}>
              <h3 style={{ marginBottom: 'var(--space-md)' }}>Setlist</h3>
              {gig.setlists.map((gs, i) => (
                <div key={i} style={{ marginBottom: 'var(--space-lg)' }}>
                  {gig.setlists.length > 1 && (
                    <h4 style={{ fontSize: 'var(--text-sm)', color: 'var(--color-amber)', marginBottom: 'var(--space-sm)' }}>Set {gs.setNumber}</h4>
                  )}
                  {gs.setlist?.songs?.map((ss, j) => (
                    <div key={j} style={{
                      display: 'flex', gap: 'var(--space-sm)', padding: 'var(--space-xs) 0',
                      fontSize: 'var(--text-sm)', color: ss.type === 'SONG' ? 'var(--text-secondary)' : 'var(--text-muted)',
                      fontStyle: ss.type !== 'SONG' ? 'italic' : 'normal',
                      borderBottom: '1px solid rgba(255,255,255,0.03)',
                    }}>
                      <span style={{ color: 'var(--text-muted)', minWidth: 24, textAlign: 'right' }}>{ss.type === 'SONG' ? j + 1 : ''}</span>
                      <span style={{ flex: 1 }}>
                        {ss.type === 'SONG' ? (ss.song?.title || 'Unknown') : (ss.label || ss.type.replace('_', ' '))}
                      </span>
                      {ss.song?.artist && <span style={{ color: 'var(--text-muted)', fontSize: 'var(--text-xs)' }}>{ss.song.artist}</span>}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* Media */}
          {gig.media?.length > 0 && (
            <div style={{ marginBottom: 'var(--space-2xl)' }}>
              <h3 style={{ marginBottom: 'var(--space-md)' }}>Photos & Videos</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-sm)' }}>
                {gig.media.map(m => (
                  <div key={m.id} style={{ aspectRatio: '1', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'var(--bg-card)' }}>
                    {(m.type === 'image') ? (
                      <img src={m.url} alt={m.caption || ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                    ) : (
                      <a href={m.url} target="_blank" rel="noopener noreferrer" className="gig-detail__video-link">
                        {(() => {
                          const ytMatch = m.url?.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
                          return ytMatch ? (
                            <img src={`https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`} alt="Video thumbnail" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                          ) : null;
                        })()}
                        <span style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-sm)' }}>
                          <span style={{ fontSize: 'var(--text-3xl)' }}>{'\u25B6'}</span>
                          <span style={{ fontSize: 'var(--text-sm)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            {m.type === 'video' || m.type === 'youtube' ? 'Watch Video' : 'Open Link'}
                          </span>
                        </span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ textAlign: 'center', paddingTop: 'var(--space-xl)' }}>
            <Link to={isPast ? '/archive' : '/shows'} className="btn btn--secondary">
              &larr; Back to {isPast ? 'Archive' : 'Shows'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
