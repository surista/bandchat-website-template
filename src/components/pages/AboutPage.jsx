import { usePublicApi } from '../../hooks/usePublicApi';
import { publicApi } from '../../services/api';
import MemberCard from '../features/MemberCard';
import '../../../styles/pages/about.css';

export default function AboutPage() {
  const { data: members, loading, error } = usePublicApi(() => publicApi.getBandMembers(), []);
  const { data: stats } = usePublicApi(() => publicApi.getStats(), []);

  const currentMembers = members?.filter(m => {
    const hasActiveStint = m.stints?.some(s => !s.endDate);
    return hasActiveStint && !m.isGuest;
  }) || [];

  const guestMembers = members?.filter(m => m.isGuest) || [];

  const pastMembers = members?.filter(m => {
    const allStintsEnded = m.stints?.length > 0 && m.stints.every(s => s.endDate);
    return allStintsEnded && !m.isGuest;
  }) || [];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero__title">About the Band</h1>
          <p className="page-hero__subtitle">
            The story of Tokyo's hardest-hitting classic rock covers band
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-story">
            <p>
              Frozen Assets is a classic rock covers band based in Tokyo, Japan.
              Born from a shared obsession with the music that defined an era, we
              bring the anthems of rock's golden age to life on stages across the city.
            </p>
            <p>
              From intimate live houses to packed venues, every Frozen Assets show
              is an electric experience. We don't just play the songs &mdash; we
              channel the energy, the swagger, and the raw power that made this
              music legendary.
            </p>
            <p>
              Whether it's Van Halen's arena-shaking "Jump," the raw blues
              swagger of The Black Crowes, Steppenwolf's "Born To Be Wild," or
              Prince at his most electrifying &mdash; we deliver it all with
              the intensity these songs deserve.
            </p>
          </div>

          {stats && (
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
                  <div className="about-stat__label">Songs in Repertoire</div>
                </div>
              )}
              {stats.totalMembers > 0 && (
                <div className="about-stat">
                  <div className="about-stat__number">{stats.totalMembers}</div>
                  <div className="about-stat__label">Band Members</div>
                </div>
              )}
              {stats.topVenues?.length > 0 && (
                <div className="about-stat">
                  <div className="about-stat__number">{stats.topVenues.length}</div>
                  <div className="about-stat__label">Venues</div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title">The Band</h2>

          {loading && <div className="loading"><div className="loading-spinner" /></div>}
          {error && <div className="error-message">Failed to load members</div>}

          {currentMembers.length > 0 && (
            <div className="about-members__grid stagger-children">
              {currentMembers.map(member => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          )}

          {guestMembers.length > 0 && (
            <>
              <h3 className="about-members__section-title">Guest Musicians</h3>
              <div className="about-members__grid stagger-children">
                {guestMembers.map(member => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </div>
            </>
          )}

          {pastMembers.length > 0 && (
            <>
              <h3 className="about-members__section-title">Alumni</h3>
              <div className="about-members__grid stagger-children">
                {pastMembers.map(member => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
