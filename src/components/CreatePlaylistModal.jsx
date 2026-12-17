import { useState } from 'react';
import { CloseIcon } from './Icons';

const PLAYLIST_COLORS = [
  'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)',
  'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
  'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
  'linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)',
  'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
  'linear-gradient(135deg, #6366f1 0%, #d946ef 100%)',
];

export default function CreatePlaylistModal({ onClose, onCreate }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState(PLAYLIST_COLORS[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onCreate({ name: trimmed, description: description.trim(), color });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Создать плейлист">
        <div className="modal-header">
          <h2>Новый плейлист</h2>
          <button type="button" className="icon-action-btn" onClick={onClose} aria-label="Закрыть">
            <CloseIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="pl-name">Название плейлиста</label>
            <input
              id="pl-name"
              type="text"
              placeholder="Например: Ночной драйв"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              maxLength={50}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="pl-desc">Описание (необязательно)</label>
            <textarea
              id="pl-desc"
              placeholder="Лучшие треки для настроения..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              maxLength={140}
            />
          </div>

          <div className="form-group">
            <label>Обложка плейлиста</label>
            <div className="color-picker-row">
              {PLAYLIST_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-swatch ${color === c ? 'is-selected' : ''}`}
                  style={{ background: c }}
                  onClick={() => setColor(c)}
                  aria-label="Выбрать цвет"
                />
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="btn-primary" disabled={!name.trim()}>
              Создать
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
