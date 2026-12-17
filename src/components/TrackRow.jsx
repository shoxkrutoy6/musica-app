import { PlayIcon, PauseIcon, HeartIcon, PlusIcon, TrashIcon } from './Icons';
import { formatTime } from '../data/musicData';

export default function TrackRow({
  track,
  index,
  isCurrent,
  isPlaying,
  isFavorite,
  onPlay,
  onToggleFavorite,
  onAddToPlaylist,
  onRemoveFromPlaylist,
  onOpenArtist,
  onOpenAlbum,
}) {
  return (
    <div
      className={`track-row ${isCurrent ? 'is-current' : ''}`}
      onDoubleClick={onPlay}
    >
      <div className="track-row-num">
        <span className="num-text">
          {isCurrent && isPlaying ? (
            <span className="row-eq" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          ) : (
            index + 1
          )}
        </span>
        <button
          type="button"
          className="row-play-btn"
          onClick={onPlay}
          aria-label={isCurrent && isPlaying ? `Пауза ${track.title}` : `Воспроизвести ${track.title}`}
        >
          {isCurrent && isPlaying ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
        </button>
      </div>

      <div className="track-row-main" onClick={onPlay}>
        <img src={track.cover} alt={track.title} className="track-row-cover" loading="lazy" />
        <div className="track-row-info">
          <div className="track-row-title">{track.title}</div>
          <div className="track-row-artist-wrap">
            {onOpenArtist && track.artistId ? (
              <button
                type="button"
                className="track-row-artist link-subtle"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenArtist(track.artistId);
                }}
              >
                {track.artist}
              </button>
            ) : (
              <span className="track-row-artist">{track.artist}</span>
            )}
          </div>
        </div>
      </div>

      <div className="track-row-album">
        {onOpenAlbum && track.albumId ? (
          <button
            type="button"
            className="link-subtle"
            onClick={() => onOpenAlbum(track.albumId)}
          >
            {track.album}
          </button>
        ) : (
          <span>{track.album || 'Сингл'}</span>
        )}
      </div>

      <div className="track-row-genre">
        <span className="genre-chip">{track.category}</span>
      </div>

      <div className="track-row-controls">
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

        {onRemoveFromPlaylist && (
          <button
            type="button"
            className="icon-action-btn is-danger"
            onClick={() => onRemoveFromPlaylist(track.id)}
            title="Удалить из плейлиста"
            aria-label="Удалить из плейлиста"
          >
            <TrashIcon size={15} />
          </button>
        )}

        <span className="track-row-duration">{formatTime(track.duration)}</span>
      </div>
    </div>
  );
}
