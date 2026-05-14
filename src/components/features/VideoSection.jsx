import { useSiteConfig } from '../../context/SiteConfigContext';
import '../../../styles/components/video-section.css';

// Matches youtube.com/watch?v=, youtube.com/shorts/, and youtu.be/ short links.
// 11-char video ID is the standard YouTube format. Mirrors the regex used in
// the BandChat mobile app (MessageBubble + GigGalleryScreen) so behavior is
// consistent across the platform.
const YOUTUBE_REGEX = /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/|m\.youtube\.com\/watch\?v=)([\w-]{11})/;

function extractVideoId(url) {
  if (!url) return null;
  const m = url.match(YOUTUBE_REGEX);
  return m ? m[1] : null;
}

/**
 * Renders embedded YouTube videos the band added under
 * Settings → Website → Advanced Customizations in BandChat.
 *
 * Returns null (renders nothing) when:
 *   - The kill switch `config.useCustomizations` is false
 *   - The band hasn't added any video URLs
 *   - None of the URLs parse as YouTube
 *
 * The kill switch is the band's "revert to plain BandChat sync" panic button —
 * flipping it off in the BandChat UI hides this section without losing data.
 */
export default function VideoSection() {
  const config = useSiteConfig();

  if (config.useCustomizations !== true) return null;

  const urls = config.customizations?.youtubeUrls;
  if (!Array.isArray(urls) || urls.length === 0) return null;

  const videos = urls
    .map((u) => ({ url: u, id: extractVideoId(u) }))
    .filter((v) => v.id);

  if (videos.length === 0) return null;

  return (
    <section className="section section--alt video-section">
      <div className="container">
        <h2 className="section-title section-title--center">Watch</h2>
        <div className="video-section__grid">
          {videos.map((v) => (
            <div key={v.id} className="video-section__item">
              <div className="video-section__embed">
                <iframe
                  src={`https://www.youtube.com/embed/${v.id}`}
                  title={`YouTube video ${v.id}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
