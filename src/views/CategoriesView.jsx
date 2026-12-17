import TrackRow from '../components/TrackRow';
import { PlayIcon } from '../components/Icons';

export default function CategoriesView({
  categories,
  selectedCategory,
  onSelectCategory,
  tracks,
  currentTrack,
  isPlaying,
  favorites,
  onPlayTrack,
  onToggleFavorite,
  onAddToPlaylist,
  onOpenArtist,
  onOpenAlbum,
}) {
  const activeCat = categories.find((c) => c.id === selectedCategory) || categories[0];
  const filteredTracks = tracks.filter((t) => t.category === activeCat.id);

  return (
    <div className="view-container fade-in">
      <div className="view-title-row">
        <div>
          <h1 className="page-title">Категории</h1>
          <p className="page-subtitle">Выберите направление под ваше настроение</p>
        </div>
      </div>

      <div className="categories-grid">
        {categories.map((cat) => {
          const count = tracks.filter((t) => t.category === cat.id).length;
          const isSelected = activeCat.id === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              className={`category-card ${isSelected ? 'is-selected' : ''}`}
              style={{ background: cat.gradient }}
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="category-card-top">
                <span className="category-card-name">{cat.name}</span>
                <span className="category-card-count">{count} треков</span>
              </div>
              <span className="category-card-sub">{cat.subtitle}</span>
            </button>
          );
        })}
      </div>

      <section className="section-block">
        <div className="section-header">
          <div className="section-title-group">
            <h2>{activeCat.name}</h2>
            <span className="section-count">{filteredTracks.length} треков</span>
          </div>
          {filteredTracks.length > 0 && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => onPlayTrack(filteredTracks[0], filteredTracks)}
            >
              <PlayIcon size={16} />
              <span>Слушать всё</span>
            </button>
          )}
        </div>

        <div className="track-list">
          {filteredTracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              isCurrent={currentTrack?.id === track.id}
              isPlaying={isPlaying}
              isFavorite={favorites.includes(track.id)}
              onPlay={() => onPlayTrack(track, filteredTracks)}
              onToggleFavorite={onToggleFavorite}
              onAddToPlaylist={onAddToPlaylist}
              onOpenArtist={onOpenArtist}
              onOpenAlbum={onOpenAlbum}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
