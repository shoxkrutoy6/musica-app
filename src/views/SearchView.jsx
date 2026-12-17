import { useState } from 'react';
import TrackRow from '../components/TrackRow';
import { SearchIcon } from '../components/Icons';

export default function SearchView({
  query,
  onQueryChange,
  tracks,
  artists,
  albums,
  categories,
  currentTrack,
  isPlaying,
  favorites,
  onPlayTrack,
  onToggleFavorite,
  onAddToPlaylist,
  onOpenArtist,
  onOpenAlbum,
  onSelectCategory,
}) {
  const [tab, setTab] = useState('all');
  const q = query.trim().toLowerCase();

  const matchedTracks = q
    ? tracks.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.artist.toLowerCase().includes(q) ||
          (t.album && t.album.toLowerCase().includes(q)) ||
          t.category.toLowerCase().includes(q)
      )
    : tracks;

  const matchedArtists = q
    ? artists.filter(
        (a) => a.name.toLowerCase().includes(q) || a.genre.toLowerCase().includes(q)
      )
    : artists;

  const matchedAlbums = q
    ? albums.filter(
        (al) =>
          al.title.toLowerCase().includes(q) ||
          al.artist.toLowerCase().includes(q) ||
          al.genre.toLowerCase().includes(q)
      )
    : albums;

  const hasResults =
    matchedTracks.length > 0 || matchedArtists.length > 0 || matchedAlbums.length > 0;

  return (
    <div className="view-container fade-in">
      <div className="view-title-row">
        <div>
          <h1 className="page-title">Поиск музыки</h1>
          <p className="page-subtitle">
            {q ? `Результаты по запросу «${query}»` : 'Найдите любимые треки, исполнителей или жанры'}
          </p>
        </div>
      </div>

      {/* Inline mobile/convenience search input */}
      <div className="search-tabs">
        {[
          { id: 'all', label: 'Всё' },
          { id: 'tracks', label: `Треки (${matchedTracks.length})` },
          { id: 'artists', label: `Исполнители (${matchedArtists.length})` },
          { id: 'albums', label: `Альбомы (${matchedAlbums.length})` },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab-pill ${tab === t.id ? 'is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {!q && (
        <section className="section-block">
          <div className="section-header">
            <h2>Быстрый выбор жанра</h2>
          </div>
          <div className="categories-grid-sm">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="category-card-sm"
                style={{ background: cat.gradient }}
                onClick={() => onSelectCategory(cat.id)}
              >
                <span className="cat-name">{cat.name}</span>
                <span className="cat-sub">{cat.subtitle}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {!hasResults ? (
        <div className="empty-state">
          <SearchIcon size={40} />
          <h3>Ничего не найдено</h3>
          <p>Попробуйте изменить запрос или выбрать категорию.</p>
          <button type="button" className="btn-glass" onClick={() => onQueryChange('')}>
            Сбросить поиск
          </button>
        </div>
      ) : (
        <>
          {(tab === 'all' || tab === 'artists') && matchedArtists.length > 0 && (
            <section className="section-block">
              <div className="section-header">
                <h2>Исполнители</h2>
              </div>
              <div className="media-grid">
                {matchedArtists.map((artist) => (
                  <button
                    key={artist.id}
                    type="button"
                    className="media-card is-artist"
                    onClick={() => onOpenArtist(artist.id)}
                  >
                    <div className="media-card-img-wrap is-round">
                      <img src={artist.cover} alt={artist.name} />
                    </div>
                    <div className="media-card-title">{artist.name}</div>
                    <div className="media-card-sub">{artist.genre}</div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {(tab === 'all' || tab === 'albums') && matchedAlbums.length > 0 && (
            <section className="section-block">
              <div className="section-header">
                <h2>Альбомы</h2>
              </div>
              <div className="media-grid">
                {matchedAlbums.map((album) => (
                  <button
                    key={album.id}
                    type="button"
                    className="media-card"
                    onClick={() => onOpenAlbum(album.id)}
                  >
                    <div className="media-card-img-wrap">
                      <img src={album.cover} alt={album.title} />
                    </div>
                    <div className="media-card-title">{album.title}</div>
                    <div className="media-card-sub">{album.artist}</div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {(tab === 'all' || tab === 'tracks') && matchedTracks.length > 0 && (
            <section className="section-block">
              <div className="section-header">
                <h2>Треки</h2>
              </div>
              <div className="track-list">
                {matchedTracks.map((track, idx) => (
                  <TrackRow
                    key={track.id}
                    track={track}
                    index={idx}
                    isCurrent={currentTrack?.id === track.id}
                    isPlaying={isPlaying}
                    isFavorite={favorites.includes(track.id)}
                    onPlay={() => onPlayTrack(track, matchedTracks)}
                    onToggleFavorite={onToggleFavorite}
                    onAddToPlaylist={onAddToPlaylist}
                    onOpenArtist={onOpenArtist}
                    onOpenAlbum={onOpenAlbum}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
