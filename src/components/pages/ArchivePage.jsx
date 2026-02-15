import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { usePublicApi } from '../../hooks/usePublicApi';
import { publicApi } from '../../services/api';
import '../../../styles/pages/archive.css';

function sameDay(d1, d2) {
  return d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();
}

function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function getActiveMembersOnDate(members, date) {
  return members.filter(m => {
    if (m.isGuest) return false;
    return m.stints.some(s => {
      const start = new Date(s.startDate);
      const end = s.endDate ? new Date(s.endDate) : new Date('2099-01-01');
      return date >= start && date <= end;
    });
  });
}

function getSetlistStats(setlistSongs) {
  let songCount = 0;
  let totalDuration = 0;
  for (const entry of setlistSongs) {
    if (entry.type === 'SONG' && entry.song) {
      songCount++;
      if (entry.song.duration) totalDuration += entry.song.duration;
    }
  }
  return { songCount, totalDuration };
}

export default function ArchivePage() {
  const { data: gigs, loading, error } = usePublicApi(() => publicApi.getGigArchive(), []);
  const { data: allSetlists } = usePublicApi(() => publicApi.getSetlists(), []);
  const { data: allMembers } = usePublicApi(() => publicApi.getBandMembers(), []);

  // Build a lookup of setlist data matched to gigs
  const gigExtras = useMemo(() => {
    if (!gigs) return {};
    const extras = {};

    for (const gig of gigs) {
      const gigDate = new Date(gig.date);
      let songCount = 0;
      let totalDuration = 0;

      // Check gig's own setlists first
      const gigHasSetlist = gig.setlists?.some(gs => gs.setlist?.songs?.length > 0);
      if (gigHasSetlist) {
        for (const gs of gig.setlists) {
          if (gs.setlist?.songs) {
            const stats = getSetlistStats(gs.setlist.songs);
            songCount += stats.songCount;
            totalDuration += stats.totalDuration;
          }
        }
      } else if (allSetlists) {
        // Try matching from setlists.json
        const matched = allSetlists.find(sl => {
          const slDate = new Date(sl.performedAt);
          if (!sameDay(gigDate, slDate)) return false;
          if (!sl.venue || !gig.venue) return false;
          return sl.venue.toLowerCase().includes(gig.venue.toLowerCase()) ||
            gig.venue.toLowerCase().includes(sl.venue.toLowerCase());
        });
        if (matched?.songs) {
          const stats = getSetlistStats(matched.songs);
          songCount = stats.songCount;
          totalDuration = stats.totalDuration;
        }
      }

      // Get lineup members
      let members = [];
      if (allMembers) {
        members = getActiveMembersOnDate(allMembers, gigDate);
      }

      extras[gig.id] = { songCount, totalDuration, members };
    }

    return extras;
  }, [gigs, allSetlists, allMembers]);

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
                  const extra = gigExtras[gig.id] || {};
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
                          {extra.songCount > 0 && <span>{extra.songCount} songs</span>}
                          {extra.totalDuration > 0 && <span>{formatDuration(extra.totalDuration)}</span>}
                          {gig.media?.length > 0 && <span>{gig.media.length} media</span>}
                        </div>
                        {extra.members?.length > 0 && (
                          <div className="archive-gig__members">
                            {extra.members.slice(0, 6).map(m => (
                              m.imageUrl ? (
                                <img key={m.id} src={m.imageUrl} alt={m.name} className="archive-gig__avatar" title={m.name} />
                              ) : (
                                <div key={m.id} className="archive-gig__avatar-placeholder" title={m.name}>
                                  {m.name?.charAt(0)}
                                </div>
                              )
                            ))}
                            {extra.members.length > 6 && (
                              <span className="archive-gig__member-count">+{extra.members.length - 6}</span>
                            )}
                          </div>
                        )}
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
