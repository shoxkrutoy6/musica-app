import {
  PlayIcon,
  PauseIcon,
  NextIcon,
  PrevIcon,
  ShuffleIcon,
  RepeatIcon,
  HeartIcon,
  VolumeIcon,
  QueueIcon,
} from './Icons';
import { formatTime } from '../data/musicData';

export default function PlayerBar({
  currentTrack,
  isPlaying,
  isBuffering,
  currentTime,
  duration,
  volume,
  isMuted,
  shuffle,
  repeatMode,
  isFavorite,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onCycleRepeat,
  onToggleFavorite,
  onToggleQueue,
  showQueue,
}) {
  const effectiveDuration = duration || currentTrack?.duration || 0;
  const progressPct = effectiveDuration > 0 ? Math.min(100, (currentTime / effectiveDuration) * 100) : 0;
  const volumePct = isMuted ? 0 : Math.round(volume * 100);

  return (
    <footer className="player-bar" role="region" aria-label="Музыкальный плеер">
      {/* Left: Track Info */}
      <div className="player-left">
        {currentTrack ? (
          <>
            <div className={`player-cover-wrap ${isPlaying ? 'is-spinning' : ''}`}>
              <img src={currentTrack.cover} alt={currentTrack.title} className="player-cover" />
            </div>
            <div className="player-meta">
              <div className="player-title" title={currentTrack.title}>
                {currentTrack.title}
              </div>
              <div className="player-artist" title={currentTrack.artist}>
                {currentTrack.artist}
              </div>
            </div>
            <button
              type="button"
              className={`icon-action-btn player-like-btn ${isFavorite ? 'is-liked' : ''}`}
              onClick={() => onToggleFavorite(currentTrack.id)}
              title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
              aria-label="Избранное"
            >
              <HeartIcon size={18} filled={isFavorite} />
            </button>
          </>
        ) : (
          <div className="player-empty-meta">Выберите трек для воспроизведения</div>
        )}
      </div>

      {/* Center: Playback Controls & Progress */}
      <div className="player-center">
        <div className="player-controls">
          <button
            type="button"
            className={`ctrl-btn ${shuffle ? 'is-active' : ''}`}
            onClick={onToggleShuffle}
            title="Перемешать (Shuffle)"
            aria-label="Перемешать"
          >
            <ShuffleIcon size={17} />
          </button>

          <button
            type="button"
            className="ctrl-btn"
            onClick={onPrev}
            title="Предыдущий трек"
            aria-label="Предыдущий трек"
          >
            <PrevIcon size={20} />
          </button>

          <button
            type="button"
            className={`play-pause-btn ${isBuffering ? 'is-loading' : ''}`}
            onClick={onTogglePlay}
            disabled={!currentTrack}
            title={isPlaying ? 'Пауза' : 'Воспроизвести'}
            aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
          >
            {isPlaying ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
          </button>

          <button
            type="button"
            className="ctrl-btn"
            onClick={onNext}
            title="Следующий трек"
            aria-label="Следующий трек"
          >
            <NextIcon size={20} />
          </button>

          <button
            type="button"
            className={`ctrl-btn repeat-btn ${repeatMode !== 'off' ? 'is-active' : ''}`}
            onClick={onCycleRepeat}
            title={
              repeatMode === 'off'
                ? 'Повтор выключен'
                : repeatMode === 'all'
                ? 'Повторять очередь'
                : 'Повторять текущий трек'
            }
            aria-label="Повтор"
          >
            <RepeatIcon size={17} />
            {repeatMode === 'one' && <span className="repeat-one-badge">1</span>}
          </button>
        </div>

        <div className="player-progress-row">
          <span className="time-label">{formatTime(currentTime)}</span>
          <div className="range-slider-wrap">
            <div className="range-track-bg">
              <div className="range-track-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <input
              type="range"
              min={0}
              max={effectiveDuration || 100}
              step="0.1"
              value={Math.min(currentTime, effectiveDuration || 100)}
              onChange={(e) => onSeek(Number(e.target.value))}
              className="range-input"
              aria-label="Перемотка трека"
              disabled={!currentTrack}
            />
          </div>
          <span className="time-label">{formatTime(effectiveDuration)}</span>
        </div>
      </div>

      {/* Right: Queue & Volume */}
      <div className="player-right">
        <button
          type="button"
          className={`ctrl-btn ${showQueue ? 'is-active' : ''}`}
          onClick={onToggleQueue}
          title="Очередь воспроизведения"
          aria-label="Очередь воспроизведения"
        >
          <QueueIcon size={18} />
        </button>

        <button
          type="button"
          className="ctrl-btn"
          onClick={onToggleMute}
          title={isMuted ? 'Включить звук' : 'Выключить звук'}
          aria-label="Громкость"
        >
          <VolumeIcon size={19} muted={isMuted || volume === 0} low={volume > 0 && volume < 0.45} />
        </button>

        <div className="volume-slider-wrap">
          <div className="range-track-bg">
            <div className="range-track-fill" style={{ width: `${volumePct}%` }} />
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            className="range-input"
            aria-label="Регулировка громкости"
          />
        </div>
      </div>
    </footer>
  );
}
