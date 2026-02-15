import { usePublicApi } from '../../hooks/usePublicApi';
import { publicApi } from '../../services/api';
import '../../../styles/pages/stats.css';

export default function StatsPage() {
  const { data: stats, loading, error } = usePublicApi(() => publicApi.getStats(), []);
  const { data: songs } = usePublicApi(() => publicApi.getSongs(), []);
  const { data: archive } = usePublicApi(() => publicApi.getGigArchive(), []);

  // Compute extra stats from songs data
  const artistBreakdown = (() => {
    if (!songs || songs.length === 0) return [];
    const counts = {};
    songs.forEach(s => {
      if (s.artist) counts[s.artist] = (counts[s.artist] || 0) + 1;
    });
    return Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10);
  })();

  // Gigs per year from archive
  const gigsPerYear = (() => {
    if (!archive || archive.length === 0) return [];
    const counts = {};
    archive.forEach(g => {
      const year = new Date(g.date).getFullYear();
      counts[year] = (counts[year] || 0) + 1;
    });
    return Object.entries(counts).sort(([a], [b]) => Number(a) - Number(b));
  })();

  const maxGigsInYear = Math.max(...gigsPerYear.map(([, c]) => c), 1);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero__title">Stats</h1>
          <p className="page-hero__subtitle">
            Frozen Assets by the numbers
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading && <div className="loading"><div className="loading-spinner" /></div>}
          {error && <div className="error-message">Failed to load stats</div>}

          {stats && (
            <>
              {/* Big numbers */}
              <div className="stats-grid">
                {stats.totalGigs > 0 && (
                  <div className="stat-card">
                    <div className="stat-card__number">{stats.totalGigs}</div>
                    <div className="stat-card__label">Shows Played</div>
                  </div>
                )}
                {stats.totalSongs > 0 && (
                  <div className="stat-card">
                    <div className="stat-card__number">{stats.totalSongs}</div>
                    <div className="stat-card__label">Songs in Repertoire</div>
                  </div>
                )}
                {stats.totalMembers > 0 && (
                  <div className="stat-card">
                    <div className="stat-card__number">{stats.totalMembers}</div>
                    <div className="stat-card__label">Band Members</div>
                  </div>
                )}
                {stats.totalVenues > 0 && (
                  <div className="stat-card">
                    <div className="stat-card__number">{stats.totalVenues}</div>
                    <div className="stat-card__label">Venues Played</div>
                  </div>
                )}
              </div>

              {/* Top Venues */}
              {stats.topVenues?.length > 0 && (
                <div className="stats-section">
                  <h2 className="section-title">Top Venues</h2>
                  <div className="stats-bar-chart">
                    {stats.topVenues.map((v, i) => (
                      <div key={i} className="stats-bar">
                        <div className="stats-bar__label">{v.venue}</div>
                        <div className="stats-bar__track">
                          <div
                            className="stats-bar__fill"
                            style={{ width: `${(v.count / stats.topVenues[0].count) * 100}%` }}
                          />
                        </div>
                        <div className="stats-bar__value">{v.count}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Gigs per year */}
              {gigsPerYear.length > 0 && (
                <div className="stats-section">
                  <h2 className="section-title">Shows Per Year</h2>
                  <div className="stats-bar-chart">
                    {gigsPerYear.map(([year, count]) => (
                      <div key={year} className="stats-bar">
                        <div className="stats-bar__label">{year}</div>
                        <div className="stats-bar__track">
                          <div
                            className="stats-bar__fill stats-bar__fill--amber"
                            style={{ width: `${(count / maxGigsInYear) * 100}%` }}
                          />
                        </div>
                        <div className="stats-bar__value">{count}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Top artists */}
              {artistBreakdown.length > 0 && (
                <div className="stats-section">
                  <h2 className="section-title">Most Covered Artists</h2>
                  <div className="stats-bar-chart">
                    {artistBreakdown.map(([artist, count]) => (
                      <div key={artist} className="stats-bar">
                        <div className="stats-bar__label">{artist}</div>
                        <div className="stats-bar__track">
                          <div
                            className="stats-bar__fill stats-bar__fill--red"
                            style={{ width: `${(count / artistBreakdown[0][1]) * 100}%` }}
                          />
                        </div>
                        <div className="stats-bar__value">{count} {count === 1 ? 'song' : 'songs'}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {stats.lastUpdated && (
                <div className="stats-footer">
                  Last updated: {new Date(stats.lastUpdated).toLocaleDateString()}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
