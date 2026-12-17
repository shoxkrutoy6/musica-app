import { CloseIcon, PlayIcon } from './Icons';
import { formatTime } from '../data/musicData';

export default function QueueDrawer({
  isOpen,
  onClose,
  queue,
  currentTrack,
  isPlaying,
  onPlayTrack,
}) {
  if (!isOpen) return null;

  return (
    <aside className="queue-drawer" aria-label="Очередь воспроизведения">
      <div className="queue-header">
        <h3>Очередь</h3>
        <button type="button" className="icon-action-btn" onClick={onClose} aria-label="Закрыть очередь">
          <CloseIcon size={18} />
        </button>
      </div>

      {currentTrack && (
        <div className="queue-section">
          <div className="queue-section-label">Сейчас играет</div>
          <div className="queue-item is-current">
            <img src={currentTrack.cover} alt={currentTrack.title} />
            <div className="queue-item-info">
              <div className="queue-item-title">{currentTrack.title}</div>
              <div className="queue-item-artist">{currentTrack.artist}</div>
            </div>
            <span className="queue-item-time">
              {isPlaying ? '▶' : formatTime(currentTrack.duration)}
            </span>
          </div>
        </div>
      )}

      <div className="queue-section queue-list-scroll">
        <div className="queue-section-label">Далее в очереди ({queue.length})</div>
        {queue.map((track) => {
          const isCurr = currentTrack?.id === track.id;
          return (
            <button
              key={track.id}
              type="button"
              className={`queue-item ${isCurr ? 'is-current' : ''}`}
              onClick={() => onPlayTrack(track, queue)}
            >
              <img src={track.cover} alt={track.title} />
              <div className="queue-item-info">
                <div className="queue-item-title">{track.title}</div>
                <div className="queue-item-artist">{track.artist}</div>
              </div>
              <span className="queue-item-play">
                <PlayIcon size={14} />
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
