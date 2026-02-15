import { useState, useMemo } from 'react';
import { usePublicApi } from '../../hooks/usePublicApi';
import { publicApi } from '../../services/api';
import '../../../styles/pages/songs.css';

export default function SongsPage() {
  const { data: songs, loading, error } = usePublicApi(() => publicApi.getSongs(), []);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('title');

  const filtered = useMemo(() => {
    if (!songs) return [];
    let result = songs;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        s => s.title?.toLowerCase().includes(q) || s.artist?.toLowerCase().includes(q)
      );
    }

    result = [...result].sort((a, b) => {
      if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
      if (sortBy === 'artist') return (a.artist || '').localeCompare(b.artist || '');
      if (sortBy === 'key') return (a.key || '').localeCompare(b.key || '');
      return 0;
    });

    return result;
  }, [songs, search, sortBy]);

  // Count unique artists
  const artistCount = useMemo(() => {
    if (!songs) return 0;
    return new Set(songs.map(s => s.artist).filter(Boolean)).size;
  }, [songs]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero__title">Songs</h1>
          <p className="page-hero__subtitle">
            {songs ? `${songs.length} songs from ${artistCount} artists` : 'Our full repertoire'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading && <div className="loading"><div className="loading-spinner" /></div>}
          {error && <div className="error-message">Failed to load songs</div>}

          {songs && songs.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-4xl)', color: 'var(--text-muted)' }}>
              Song list coming soon.
            </div>
          )}

          {songs && songs.length > 0 && (
            <>
              <div className="songs-toolbar">
                <input
                  type="text"
                  className="songs-search"
                  placeholder="Search songs or artists..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                <div className="songs-sort">
                  <span className="songs-sort__label">Sort by:</span>
                  {['title', 'artist', 'key'].map(opt => (
                    <button
                      key={opt}
                      className={`songs-sort__btn ${sortBy === opt ? 'songs-sort__btn--active' : ''}`}
                      onClick={() => setSortBy(opt)}
                    >
                      {opt.charAt(0).toUpperCase() + opt.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="songs-count">
                {filtered.length} {filtered.length === 1 ? 'song' : 'songs'}
                {search && ` matching "${search}"`}
              </div>

              <div className="songs-grid">
                {filtered.map(song => (
                  <div key={song.id} className="song-card">
                    <div className="song-card__main">
                      <div className="song-card__title">{song.title}</div>
                      <div className="song-card__artist">{song.artist}</div>
                    </div>
                    <div className="song-card__meta">
                      {song.key && <span className="song-card__key">{song.key}</span>}
                      {song.bpm && <span className="song-card__bpm">{song.bpm} BPM</span>}
                      {song.duration && (
                        <span className="song-card__duration">
                          {Math.floor(song.duration / 60)}:{String(song.duration % 60).padStart(2, '0')}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
