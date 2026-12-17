import { useState, useRef } from 'react';
import { CloseIcon, UploadIcon, MusicNoteIcon } from './Icons';
import { generateCoverArt } from '../utils/coverArt';

export default function UploadModal({ onClose, onUploadTracks }) {
  const [isDragging, setIsDragging] = useState(false);
  const [statusText, setStatusText] = useState('');
  const fileInputRef = useRef(null);

  const processFiles = async (fileList) => {
    const files = Array.from(fileList).filter(
      (f) => f.type.startsWith('audio/') || /\.(mp3|wav|ogg|m4a|flac)$/i.test(f.name)
    );

    if (files.length === 0) {
      setStatusText('Пожалуйста, выберите аудиофайл (MP3, WAV, OGG, M4A).');
      return;
    }

    setStatusText(`Обработка ${files.length} файл(ов)...`);

    const parsedTracks = await Promise.all(
      files.map(
        (file, idx) =>
          new Promise((resolve) => {
            const url = URL.createObjectURL(file);
            const cleanName = file.name.replace(/\.[^/.]+$/, '');
            const parts = cleanName.split(' - ');
            const artist = parts.length > 1 ? parts[0].trim() : 'Локальный исполнитель';
            const title = parts.length > 1 ? parts.slice(1).join(' - ').trim() : cleanName;

            const tempAudio = new Audio();
            tempAudio.preload = 'metadata';
            tempAudio.src = url;

            const finalize = (durationSec) => {
              resolve({
                id: `local-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
                title,
                artist,
                artistId: null,
                album: 'Мои MP3-файлы',
                albumId: null,
                category: 'English',
                duration: Number.isFinite(durationSec) && durationSec > 0 ? Math.round(durationSec) : 180,
                plays: 'Локальный',
                popular: false,
                isLocal: true,
                cover: generateCoverArt(Date.now() + idx, 'vinyl', 'MP3'),
                audioUrl: url,
              });
            };

            tempAudio.onloadedmetadata = () => finalize(tempAudio.duration);
            tempAudio.onerror = () => finalize(180);
          })
      )
    );

    onUploadTracks(parsedTracks);
    onClose();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      processFiles(e.dataTransfer.files);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Загрузить MP3">
        <div className="modal-header">
          <h2>Загрузить свои MP3-файлы</h2>
          <button type="button" className="icon-action-btn" onClick={onClose} aria-label="Закрыть">
            <CloseIcon size={18} />
          </button>
        </div>

        <div
          className={`upload-dropzone ${isDragging ? 'is-dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="upload-icon-circle">
            <UploadIcon size={28} />
          </div>
          <h3>Перетащите MP3-файлы сюда</h3>
          <p>или нажмите, чтобы выбрать с компьютера (MP3, WAV, OGG, M4A)</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,.mp3,.wav,.ogg,.m4a"
            multiple
            hidden
            onChange={(e) => e.target.files?.length && processFiles(e.target.files)}
          />
        </div>

        {statusText && (
          <div className="upload-status">
            <MusicNoteIcon size={16} />
            <span>{statusText}</span>
          </div>
        )}
      </div>
    </div>
  );
}
