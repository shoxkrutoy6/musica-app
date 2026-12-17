import TrackCard from '../components/TrackCard';
import { PlayIcon, ShuffleIcon } from '../components/Icons';

export default function HomeView({
  tracks,
  popularTracks,
  recentTracks,
  categories,
  albums,
  artists,
  currentTrack,
  isPlaying,
  favorites,
  onPlayTrack,
  onShufflePlay,
  onToggleFavorite,
  onAddToPlaylist,
  onSelectCategory,
  onOpenAlbum,
  onOpenArtist,
}) {
  const heroTrack = popularTracks[0] || tracks[0];

  return (
    <div className="view-container fade-in">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-badge">SONORA EXCLUSIVE • 2026</span>
          <h1 className="hero-title">Почувствуй ритм будущего</h1>
          <p className="hero-subtitle">
            Миллионы звуковых волн, чистый бит и персональные плейлисты в одном тёмном пространстве.
          </p>
          <div className="hero-actions">
            {heroTrack && (
              <button
                type="button"
                className="btn-primary btn-lg"
                onClick={() => onPlayTrack(heroTrack, popularTracks)}
              >
                <PlayIcon size={18} />
                <span>Слушать хит</span>
              </button>
            )}
            <button
              type="button"
              className="btn-glass btn-lg"
              onClick={() => onShufflePlay(tracks)}
            >
              <ShuffleIcon size={18} />
              <span>Перемешать всё</span>
            </button>
          </div>
        </div>
        {heroTrack && (
          <div className="hero-visual" onClick={() => onPlayTrack(heroTrack, popularTracks)}>
            <img src={heroTrack.cover} alt={heroTrack.title} />
            <div className="hero-visual-caption">
              <span className="caption-label">Хит недели</span>
              <strong>{heroTrack.title}</strong>
              <span>{heroTrack.artist}</span>
            </div>
          </div>
        )}
      </section>

      {/* Quick Category Pills */}
      <section className="section-block">
        <div className="section-header">
          <h2>Жанры и настроения</h2>
        </div>
        <div className="category-pills-row">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="category-pill-btn"
              onClick={() => onSelectCategory(cat.id)}
            >
              <span className="category-pill-dot" style={{ background: cat.gradient }} />
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Tracks */}
      <section className="section-block">
        <div className="section-header">
          <h2>Популярные треки</h2>
          <span className="section-count">{popularTracks.length} треков</span>
        </div>
        <div className="tracks-grid">
          {popularTracks.map((track) => (
            <TrackCard
              key={track.id}
              track={track}
              isCurrent={currentTrack?.id === track.id}
              isPlaying={isPlaying}
              isFavorite={favorites.includes(track.id)}
              onPlay={() => onPlayTrack(track, popularTracks)}
              onToggleFavorite={onToggleFavorite}
              onAddToPlaylist={onAddToPlaylist}
              onOpenArtist={onOpenArtist}
            />
          ))}
        </div>
      </section>

      {/* Recently Played */}
      {recentTracks.length > 0 && (
        <section className="section-block">
          <div className="section-header">
            <h2>Недавно прослушанные</h2>
            <span className="section-count">История</span>
          </div>
          <div className="tracks-grid">
            {recentTracks.slice(0, 6).map((track) => (
              <TrackCard
                key={`recent-${track.id}`}
                track={track}
                isCurrent={currentTrack?.id === track.id}
                isPlaying={isPlaying}
                isFavorite={favorites.includes(track.id)}
                onPlay={() => onPlayTrack(track, recentTracks)}
                onToggleFavorite={onToggleFavorite}
                onAddToPlaylist={onAddToPlaylist}
                onOpenArtist={onOpenArtist}
              />
            ))}
          </div>
        </section>
      )}

      {/* Top Albums */}
      <section className="section-block">
        <div className="section-header">
          <h2>Популярные альбомы</h2>
        </div>
        <div className="media-grid">
          {albums.slice(0, 6).map((album) => (
            <button
              key={album.id}
              type="button"
              className="media-card"
              onClick={() => onOpenAlbum(album.id)}
            >
              <div className="media-card-img-wrap">
                <img src={album.cover} alt={album.title} loading="lazy" />
              </div>
              <div className="media-card-title">{album.title}</div>
              <div className="media-card-sub">
                {album.artist} • {album.year}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Top Artists */}
      <section className="section-block">
        <div className="section-header">
          <h2>Исполнители</h2>
        </div>
        <div className="media-grid">
          {artists.slice(0, 6).map((artist) => (
            <button
              key={artist.id}
              type="button"
              className="media-card is-artist"
              onClick={() => onOpenArtist(artist.id)}
            >
              <div className="media-card-img-wrap is-round">
                <img src={artist.cover} alt={artist.name} loading="lazy" />
              </div>
              <div className="media-card-title">{artist.name}</div>
              <div className="media-card-sub">{artist.genre} • {artist.followers}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
