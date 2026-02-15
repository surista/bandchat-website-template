import { format } from 'date-fns';
import { usePublicApi } from '../../hooks/usePublicApi';
import { publicApi } from '../../services/api';
import '../../../styles/pages/timeline.css';

const TYPE_LABELS = {
  formation: 'Formation',
  first_gig: 'First Gig',
  gig: 'Gig',
  rehearsal: 'Rehearsal',
  member_joined: 'Member Joined',
  member_left: 'Member Left',
  album_release: 'Release',
  milestone: 'Milestone',
  custom: 'Event',
};

const MILESTONE_TYPES = ['formation', 'first_gig', 'milestone', 'album_release'];

export default function TimelinePage() {
  const { data: events, loading, error } = usePublicApi(() => publicApi.getTimeline(), []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero__title">Our Story</h1>
          <p className="page-hero__subtitle">
            The history of Frozen Assets, one milestone at a time
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading && <div className="loading"><div className="loading-spinner" /></div>}
          {error && <div className="error-message">Failed to load timeline</div>}

          {events && events.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-4xl)', color: 'var(--text-muted)' }}>
              Timeline coming soon.
            </div>
          )}

          {events && events.length > 0 && (
            <div className="timeline stagger-children">
              {events.map(event => (
                <div key={event.id} className="timeline-item">
                  <div className={`timeline-item__dot ${MILESTONE_TYPES.includes(event.eventType) ? 'timeline-item__dot--milestone' : ''}`} />
                  <div className="timeline-item__date">
                    {format(new Date(event.eventDate), 'MMMM d, yyyy')}
                  </div>
                  <span className="timeline-item__type">
                    {TYPE_LABELS[event.eventType] || event.eventType}
                  </span>
                  <h3 className="timeline-item__title">{event.title}</h3>
                  {event.description && (
                    <p className="timeline-item__description">{event.description}</p>
                  )}
                  {event.imageUrl && (
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="timeline-item__image"
                      loading="lazy"
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
