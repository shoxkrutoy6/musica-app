import { PlayIcon, PauseIcon, HeartIcon, PlusIcon } from './Icons';
import { formatTime } from '../data/musicData';

export default function TrackCard({
  track,
  isCurrent,
  isPlaying,
  isFavorite,
  onPlay,
  onToggleFavorite,
  onAddToPlaylist,
  onOpenArtist,
}) {
  return (
    <div className={`track-card ${isCurrent ? 'is-current' : ''}`}>
      <div className="track-card-cover-wrap" onClick={onPlay}>
        <img src={track.cover} alt={track.title} className="track-card-cover" loading="lazy" />
        <div className="track-card-overlay">
          <button
            type="button"
            className="card-play-fab"
            onClick={(e) => {
              e.stopPropagation();
              onPlay();
            }}
            aria-label={isCurrent && isPlaying ? `Пауза ${track.title}` : `Воспроизвести ${track.title}`}
          >
            {isCurrent && isPlaying ? <PauseIcon size={22} /> : <PlayIcon size={22} />}
          </button>
        </div>

        <span className="track-category-pill">{track.category}</span>

        {isCurrent && isPlaying && (
          <div className="card-eq" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>

      <div className="track-card-body">
        <div className="track-card-title" title={track.title} onClick={onPlay}>
          {track.title}
        </div>
        <div className="track-card-meta">
          <button
            type="button"
            className="track-card-artist"
            onClick={() => onOpenArtist && track.artistId && onOpenArtist(track.artistId)}
            title={track.artist}
          >
            {track.artist}
          </button>
          <span className="track-card-duration">{formatTime(track.duration)}</span>
        </div>

        <div className="track-card-actions">
          <button
            type="button"
            className={`icon-action-btn ${isFavorite ? 'is-liked' : ''}`}
            onClick={() => onToggleFavorite(track.id)}
            title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
            aria-label="Избранное"
          >
            <HeartIcon size={16} filled={isFavorite} />
          </button>
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => onAddToPlaylist(track)}
            title="Добавить в плейлист"
            aria-label="Добавить в плейлист"
          >
            <PlusIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
