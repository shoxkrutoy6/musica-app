import TrackRow from '../components/TrackRow';
import {
  PlayIcon,
  ShuffleIcon,
  HeartIcon,
  ClockIcon,
  UploadIcon,
  MusicNoteIcon,
  TrashIcon,
} from '../components/Icons';

export default function LibraryView({
  mode, // 'favorites' | 'recent' | 'uploaded' | 'playlist'
  playlist,
  tracks,
  currentTrack,
  isPlaying,
  favorites,
  onPlayTrack,
  onShufflePlay,
  onToggleFavorite,
  onAddToPlaylist,
  onRemoveFromPlaylist,
  onDeletePlaylist,
  onOpenUpload,
  onOpenArtist,
  onOpenAlbum,
}) {
  let title = '';
  let subtitle = '';
  let badge = '';
  let gradient = 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)';
  let Icon = MusicNoteIcon;
  let emptyText = 'Здесь пока пусто.';

  if (mode === 'favorites') {
    badge = 'МЕДИАТЕКА';
    title = 'Избранные треки';
    subtitle = `Любимые композиции • ${tracks.length} треков`;
    gradient = 'linear-gradient(135deg, #ec4899 0%, #7c3aed 100%)';
    Icon = HeartIcon;
    emptyText = 'Нажмите на сердечко у любого трека, чтобы добавить его в избранное.';
  } else if (mode === 'recent') {
    badge = 'ИСТОРИЯ';
    title = 'Недавно прослушанные';
    subtitle = `Ваши последние воспроизведения • ${tracks.length} треков`;
    gradient = 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)';
    Icon = ClockIcon;
    emptyText = 'Включите любой трек — и история прослушиваний появится здесь.';
  } else if (mode === 'uploaded') {
    badge = 'ЛОКАЛЬНЫЕ ФАЙЛЫ';
    title = 'Мои MP3-файлы';
    subtitle = `Загруженные с устройства • ${tracks.length} треков`;
    gradient = 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)';
    Icon = UploadIcon;
    emptyText = 'Загрузите собственные MP3, WAV или OGG файлы и слушайте их прямо в SONORA.';
  } else if (mode === 'playlist' && playlist) {
    badge = 'ПЛЕЙЛИСТ';
    title = playlist.name;
    subtitle = playlist.description || `Пользовательский плейлист • ${tracks.length} треков`;
    gradient = playlist.color || gradient;
    Icon = MusicNoteIcon;
    emptyText = 'Этот плейлист пока пуст. Нажмите «+» на любом треке, чтобы добавить его сюда.';
  }

  return (
    <div className="view-container fade-in">
      <div className="detail-hero">
        <div className="library-hero-cover" style={{ background: gradient }}>
          <Icon size={54} filled={mode === 'favorites'} />
        </div>
        <div className="detail-info">
          <span className="detail-type">{badge}</span>
          <h1 className="detail-title">{title}</h1>
          <p className="detail-meta">{subtitle}</p>
          <div className="detail-actions">
            {tracks.length > 0 && (
              <>
                <button
                  type="button"
                  className="btn-primary btn-lg"
                  onClick={() => onPlayTrack(tracks[0], tracks)}
                >
                  <PlayIcon size={18} />
                  <span>Слушать всё</span>
                </button>
                <button
                  type="button"
                  className="btn-glass btn-lg"
                  onClick={() => onShufflePlay(tracks)}
                >
                  <ShuffleIcon size={18} />
                  <span>Перемешать</span>
                </button>
              </>
            )}

            {mode === 'uploaded' && (
              <button type="button" className="btn-primary btn-lg" onClick={onOpenUpload}>
                <UploadIcon size={18} />
                <span>Загрузить MP3</span>
              </button>
            )}

            {mode === 'playlist' && playlist && (
              <button
                type="button"
                className="btn-danger-glass"
                onClick={() => onDeletePlaylist(playlist.id)}
              >
                <TrashIcon size={16} />
                <span>Удалить плейлист</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {tracks.length === 0 ? (
        <div className="empty-state">
          <Icon size={42} />
          <h3>Пока нет треков</h3>
          <p>{emptyText}</p>
          {mode === 'uploaded' && (
            <button type="button" className="btn-primary" onClick={onOpenUpload}>
              <UploadIcon size={16} />
              <span>Выбрать MP3</span>
            </button>
          )}
        </div>
      ) : (
        <div className="track-list">
          {tracks.map((track, idx) => (
            <TrackRow
              key={`${mode}-${track.id}-${idx}`}
              track={track}
              index={idx}
              isCurrent={currentTrack?.id === track.id}
              isPlaying={isPlaying}
              isFavorite={favorites.includes(track.id)}
              onPlay={() => onPlayTrack(track, tracks)}
              onToggleFavorite={onToggleFavorite}
              onAddToPlaylist={onAddToPlaylist}
              onRemoveFromPlaylist={
                mode === 'playlist' && playlist
                  ? (trackId) => onRemoveFromPlaylist(playlist.id, trackId)
                  : undefined
              }
              onOpenArtist={onOpenArtist}
              onOpenAlbum={onOpenAlbum}
            />
          ))}
        </div>
      )}
    </div>
  );
}
