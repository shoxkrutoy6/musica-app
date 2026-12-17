import TrackRow from '../components/TrackRow';
import { PlayIcon, ShuffleIcon, ChevronLeftIcon } from '../components/Icons';

export default function ArtistsAlbumsView({
  artists,
  albums,
  tracks,
  selectedArtistId,
  selectedAlbumId,
  onSelectArtist,
  onSelectAlbum,
  onClearSelection,
  currentTrack,
  isPlaying,
  favorites,
  onPlayTrack,
  onShufflePlay,
  onToggleFavorite,
  onAddToPlaylist,
}) {
  if (selectedAlbumId) {
    const album = albums.find((a) => a.id === selectedAlbumId);
    const albumTracks = tracks.filter((t) => t.albumId === selectedAlbumId);
    if (!album) return null;

    return (
      <div className="view-container fade-in">
        <button type="button" className="back-pill-btn" onClick={onClearSelection}>
          <ChevronLeftIcon size={17} />
          <span>Все альбомы и артисты</span>
        </button>

        <div className="detail-hero">
          <img src={album.cover} alt={album.title} className="detail-cover" />
          <div className="detail-info">
            <span className="detail-type">АЛЬБОМ • {album.genre}</span>
            <h1 className="detail-title">{album.title}</h1>
            <p className="detail-meta">
              <button
                type="button"
                className="link-accent"
                onClick={() => onSelectArtist(album.artistId)}
              >
                {album.artist}
              </button>
              {' • '}
              {album.year} • {albumTracks.length} треков
            </p>
            <div className="detail-actions">
              {albumTracks.length > 0 && (
                <>
                  <button
                    type="button"
                    className="btn-primary btn-lg"
                    onClick={() => onPlayTrack(albumTracks[0], albumTracks)}
                  >
                    <PlayIcon size={18} />
                    <span>Слушать альбом</span>
                  </button>
                  <button
                    type="button"
                    className="btn-glass btn-lg"
                    onClick={() => onShufflePlay(albumTracks)}
                  >
                    <ShuffleIcon size={18} />
                    <span>Перемешать</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="track-list">
          {albumTracks.map((track, idx) => (
            <TrackRow
              key={track.id}
              track={track}
              index={idx}
              isCurrent={currentTrack?.id === track.id}
              isPlaying={isPlaying}
              isFavorite={favorites.includes(track.id)}
              onPlay={() => onPlayTrack(track, albumTracks)}
              onToggleFavorite={onToggleFavorite}
              onAddToPlaylist={onAddToPlaylist}
              onOpenArtist={onSelectArtist}
            />
          ))}
        </div>
      </div>
    );
  }

  if (selectedArtistId) {
    const artist = artists.find((a) => a.id === selectedArtistId);
    const artistTracks = tracks.filter((t) => t.artistId === selectedArtistId);
    const artistAlbums = albums.filter((al) => al.artistId === selectedArtistId);
    if (!artist) return null;

    return (
      <div className="view-container fade-in">
        <button type="button" className="back-pill-btn" onClick={onClearSelection}>
          <ChevronLeftIcon size={17} />
          <span>Все альбомы и артисты</span>
        </button>

        <div className="detail-hero">
          <img src={artist.cover} alt={artist.name} className="detail-cover is-round" />
          <div className="detail-info">
            <span className="detail-type">ИСПОЛНИТЕЛЬ • {artist.genre}</span>
            <h1 className="detail-title">{artist.name}</h1>
            <p className="detail-bio">{artist.bio}</p>
            <p className="detail-meta">{artist.followers} слушателей в месяц</p>
            <div className="detail-actions">
              {artistTracks.length > 0 && (
                <>
                  <button
                    type="button"
                    className="btn-primary btn-lg"
                    onClick={() => onPlayTrack(artistTracks[0], artistTracks)}
                  >
                    <PlayIcon size={18} />
                    <span>Слушать</span>
                  </button>
                  <button
                    type="button"
                    className="btn-glass btn-lg"
                    onClick={() => onShufflePlay(artistTracks)}
                  >
                    <ShuffleIcon size={18} />
                    <span>Перемешать</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <section className="section-block">
          <div className="section-header">
            <h2>Популярные треки</h2>
          </div>
          <div className="track-list">
            {artistTracks.map((track, idx) => (
              <TrackRow
                key={track.id}
                track={track}
                index={idx}
                isCurrent={currentTrack?.id === track.id}
                isPlaying={isPlaying}
                isFavorite={favorites.includes(track.id)}
                onPlay={() => onPlayTrack(track, artistTracks)}
                onToggleFavorite={onToggleFavorite}
                onAddToPlaylist={onAddToPlaylist}
                onOpenAlbum={onSelectAlbum}
              />
            ))}
          </div>
        </section>

        {artistAlbums.length > 0 && (
          <section className="section-block">
            <div className="section-header">
              <h2>Альбомы</h2>
            </div>
            <div className="media-grid">
              {artistAlbums.map((al) => (
                <button
                  key={al.id}
                  type="button"
                  className="media-card"
                  onClick={() => onSelectAlbum(al.id)}
                >
                  <div className="media-card-img-wrap">
                    <img src={al.cover} alt={al.title} />
                  </div>
                  <div className="media-card-title">{al.title}</div>
                  <div className="media-card-sub">{al.year}</div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="view-container fade-in">
      <div className="view-title-row">
        <div>
          <h1 className="page-title">Альбомы и исполнители</h1>
          <p className="page-subtitle">Студийные релизы и профили артистов SONORA</p>
        </div>
      </div>

      <section className="section-block">
        <div className="section-header">
          <h2>Альбомы</h2>
        </div>
        <div className="media-grid">
          {albums.map((album) => (
            <button
              key={album.id}
              type="button"
              className="media-card"
              onClick={() => onSelectAlbum(album.id)}
            >
              <div className="media-card-img-wrap">
                <img src={album.cover} alt={album.title} loading="lazy" />
              </div>
              <div className="media-card-title">{album.title}</div>
              <div className="media-card-sub">
                {album.artist} • {album.year}
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <h2>Исполнители</h2>
        </div>
        <div className="media-grid">
          {artists.map((artist) => (
            <button
              key={artist.id}
              type="button"
              className="media-card is-artist"
              onClick={() => onSelectArtist(artist.id)}
            >
              <div className="media-card-img-wrap is-round">
                <img src={artist.cover} alt={artist.name} loading="lazy" />
              </div>
              <div className="media-card-title">{artist.name}</div>
              <div className="media-card-sub">
                {artist.genre} • {artist.followers}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
