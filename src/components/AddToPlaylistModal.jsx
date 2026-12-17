import { CloseIcon, PlusIcon, MusicNoteIcon } from './Icons';

export default function AddToPlaylistModal({
  track,
  playlists,
  onClose,
  onAddTrack,
  onCreateNew,
}) {
  if (!track) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-card-sm" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Добавить в плейлист">
        <div className="modal-header">
          <h2>Добавить в плейлист</h2>
          <button type="button" className="icon-action-btn" onClick={onClose} aria-label="Закрыть">
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="modal-track-preview">
          <img src={track.cover} alt={track.title} />
          <div>
            <div className="preview-title">{track.title}</div>
            <div className="preview-artist">{track.artist}</div>
          </div>
        </div>

        <div className="playlist-pick-list">
          {playlists.length === 0 ? (
            <p className="empty-playlists-hint">У вас пока нет плейлистов.</p>
          ) : (
            playlists.map((pl) => {
              const alreadyIn = pl.trackIds.includes(track.id);
              return (
                <button
                  key={pl.id}
                  type="button"
                  className={`playlist-pick-item ${alreadyIn ? 'is-added' : ''}`}
                  onClick={() => {
                    onAddTrack(pl.id, track.id);
                    onClose();
                  }}
                >
                  <span className="playlist-pick-icon" style={{ background: pl.color }}>
                    <MusicNoteIcon size={16} />
                  </span>
                  <span className="playlist-pick-info">
                    <span className="playlist-pick-name">{pl.name}</span>
                    <span className="playlist-pick-count">{pl.trackIds.length} треков</span>
                  </span>
                  <span className="playlist-pick-status">
                    {alreadyIn ? 'Добавлено' : 'Добавить'}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-primary full-width" onClick={() => { onClose(); onCreateNew(); }}>
            <PlusIcon size={16} />
            <span>Создать новый плейлист</span>
          </button>
        </div>
      </div>
    </div>
  );
}
