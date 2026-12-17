import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  INITIAL_TRACKS,
  CATEGORIES,
  ARTISTS,
  ALBUMS,
} from './data/musicData';
import { useLocalStorage } from './hooks/useLocalStorage';
import AnimatedBackground from './components/AnimatedBackground';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PlayerBar from './components/PlayerBar';
import QueueDrawer from './components/QueueDrawer';
import CreatePlaylistModal from './components/CreatePlaylistModal';
import AddToPlaylistModal from './components/AddToPlaylistModal';
import UploadModal from './components/UploadModal';
import HomeView from './views/HomeView';
import SearchView from './views/SearchView';
import CategoriesView from './views/CategoriesView';
import ArtistsAlbumsView from './views/ArtistsAlbumsView';
import LibraryView from './views/LibraryView';
import './App.css';

export default function App() {
  // Persisted user data
  const [favorites, setFavorites] = useLocalStorage('sonora_favorites', []);
  const [playlists, setPlaylists] = useLocalStorage('sonora_playlists', []);
  const [recentIds, setRecentIds] = useLocalStorage('sonora_recent', []);
  const [volume, setVolume] = useLocalStorage('sonora_volume', 0.8);
  const [shuffle, setShuffle] = useLocalStorage('sonora_shuffle', false);
  const [repeatMode, setRepeatMode] = useLocalStorage('sonora_repeat', 'off'); // 'off' | 'all' | 'one'

  // Session uploaded MP3 tracks
  const [uploadedTracks, setUploadedTracks] = useState([]);

  const allTracks = useMemo(
    () => [...uploadedTracks, ...INITIAL_TRACKS],
    [uploadedTracks]
  );

  // Navigation & UI state
  const [activeView, setActiveView] = useState('home');
  const [viewHistory, setViewHistory] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Rap');
  const [selectedArtistId, setSelectedArtistId] = useState(null);
  const [selectedAlbumId, setSelectedAlbumId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals & Drawers
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);
  const [trackForPlaylist, setTrackForPlaylist] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showQueue, setShowQueue] = useState(false);

  // Audio player state
  const audioRef = useRef(null);
  const [queue, setQueue] = useState(INITIAL_TRACKS);
  const [currentTrack, setCurrentTrack] = useState(INITIAL_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(INITIAL_TRACKS[0].duration);
  const [isMuted, setIsMuted] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  // Navigation helper with history
  const navigateTo = useCallback(
    (nextView) => {
      if (nextView !== activeView) {
        setViewHistory((prev) => [...prev.slice(-15), activeView]);
        setActiveView(nextView);
      }
      if (nextView !== 'explore') {
        setSelectedArtistId(null);
        setSelectedAlbumId(null);
      }
    },
    [activeView]
  );

  const goBack = useCallback(() => {
    if (selectedArtistId || selectedAlbumId) {
      setSelectedArtistId(null);
      setSelectedAlbumId(null);
      return;
    }
    setViewHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setActiveView(last);
      return prev.slice(0, -1);
    });
  }, [selectedArtistId, selectedAlbumId]);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (val.trim() && activeView !== 'search') {
      navigateTo('search');
    }
  };

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    navigateTo('categories');
  };

  const handleOpenArtist = (artistId) => {
    setSelectedAlbumId(null);
    setSelectedArtistId(artistId);
    navigateTo('explore');
  };

  const handleOpenAlbum = (albumId) => {
    setSelectedArtistId(null);
    setSelectedAlbumId(albumId);
    navigateTo('explore');
  };

  // Sync audio element source when currentTrack changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (audio.src !== currentTrack.audioUrl) {
      audio.src = currentTrack.audioUrl;
      audio.load();
    }

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsBuffering(false))
          .catch(() => {
            setIsBuffering(false);
            setIsPlaying(false);
          });
      }
    }
  }, [currentTrack]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync play/pause state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => setIsPlaying(false));
      }
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrack]);

  // Sync volume & mute
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Record recently played
  const recordRecent = useCallback(
    (trackId) => {
      setRecentIds((prev) => [trackId, ...prev.filter((id) => id !== trackId)].slice(0, 25));
    },
    [setRecentIds]
  );

  // Play specific track
  const handlePlayTrack = useCallback(
    (track, sourceList) => {
      if (!track) return;
      if (sourceList && sourceList.length > 0) {
        setQueue(sourceList);
      }
      if (currentTrack?.id === track.id) {
        setIsPlaying((prev) => !prev);
      } else {
        setCurrentTrack(track);
        setIsPlaying(true);
        recordRecent(track.id);
      }
    },
    [currentTrack, recordRecent]
  );

  // Shuffle play a list
  const handleShufflePlay = useCallback(
    (list) => {
      if (!list || list.length === 0) return;
      setShuffle(true);
      const randomIndex = Math.floor(Math.random() * list.length);
      const chosen = list[randomIndex];
      setQueue(list);
      setCurrentTrack(chosen);
      setIsPlaying(true);
      recordRecent(chosen.id);
    },
    [recordRecent, setShuffle]
  );

  // Next track
  const handleNext = useCallback(() => {
    if (!queue.length) return;
    if (repeatMode === 'one' && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
      return;
    }

    let nextIndex;
    if (shuffle && queue.length > 1) {
      const currIdx = queue.findIndex((t) => t.id === currentTrack?.id);
      do {
        nextIndex = Math.floor(Math.random() * queue.length);
      } while (nextIndex === currIdx);
    } else {
      const currIdx = queue.findIndex((t) => t.id === currentTrack?.id);
      nextIndex = currIdx + 1;
      if (nextIndex >= queue.length) {
        if (repeatMode === 'all') {
          nextIndex = 0;
        } else {
          setIsPlaying(false);
          return;
        }
      }
    }

    const nextTrack = queue[nextIndex];
    if (nextTrack) {
      setCurrentTrack(nextTrack);
      setIsPlaying(true);
      recordRecent(nextTrack.id);
    }
  }, [queue, currentTrack, shuffle, repeatMode, recordRecent]);

  // Previous track
  const handlePrev = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    if (!queue.length) return;
    const currIdx = queue.findIndex((t) => t.id === currentTrack?.id);
    const prevIdx = currIdx <= 0 ? queue.length - 1 : currIdx - 1;
    const prevTrack = queue[prevIdx];
    if (prevTrack) {
      setCurrentTrack(prevTrack);
      setIsPlaying(true);
      recordRecent(prevTrack.id);
    }
  }, [queue, currentTrack, recordRecent]);

  const handleSeek = (time) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
    if (val > 0 && isMuted) setIsMuted(false);
  };

  const handleCycleRepeat = () => {
    setRepeatMode((prev) => (prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'));
  };

  // Spacebar play/pause shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.code === 'Space' &&
        !['INPUT', 'TEXTAREA', 'BUTTON'].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        if (currentTrack) setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentTrack]);

  // Favorites
  const toggleFavorite = (trackId) => {
    setFavorites((prev) => {
      const exists = prev.includes(trackId);
      showToast(exists ? 'Удалено из избранного' : 'Добавлено в избранное');
      return exists ? prev.filter((id) => id !== trackId) : [trackId, ...prev];
    });
  };

  // Playlists
  const handleCreatePlaylist = ({ name, description, color }) => {
    const newPl = {
      id: `pl-${Date.now()}`,
      name,
      description,
      color,
      trackIds: [],
    };
    setPlaylists((prev) => [newPl, ...prev]);
    navigateTo(`playlist:${newPl.id}`);
    showToast(`Плейлист «${name}» создан`);
  };

  const handleDeletePlaylist = (playlistId) => {
    setPlaylists((prev) => prev.filter((pl) => pl.id !== playlistId));
    if (activeView === `playlist:${playlistId}`) {
      setActiveView('home');
    }
    showToast('Плейлист удалён');
  };

  const handleAddTrackToPlaylist = (playlistId, trackId) => {
    setPlaylists((prev) =>
      prev.map((pl) => {
        if (pl.id !== playlistId) return pl;
        if (pl.trackIds.includes(trackId)) return pl;
        return { ...pl, trackIds: [...pl.trackIds, trackId] };
      })
    );
    showToast('Трек добавлен в плейлист');
  };

  const handleRemoveTrackFromPlaylist = (playlistId, trackId) => {
    setPlaylists((prev) =>
      prev.map((pl) =>
        pl.id === playlistId
          ? { ...pl, trackIds: pl.trackIds.filter((id) => id !== trackId) }
          : pl
      )
    );
    showToast('Трек удалён из плейлиста');
  };

  // Upload local MP3s
  const handleUploadTracks = (newTracks) => {
    setUploadedTracks((prev) => [...newTracks, ...prev]);
    navigateTo('uploaded');
    if (newTracks[0]) {
      setQueue((prev) => [...newTracks, ...prev]);
      setCurrentTrack(newTracks[0]);
      setIsPlaying(true);
      recordRecent(newTracks[0].id);
    }
    showToast(`Загружено треков: ${newTracks.length}`);
  };

  // Derived lists
  const popularTracks = useMemo(
    () => allTracks.filter((t) => t.popular),
    [allTracks]
  );

  const favoriteTracks = useMemo(
    () => favorites.map((id) => allTracks.find((t) => t.id === id)).filter(Boolean),
    [favorites, allTracks]
  );

  const recentTracks = useMemo(
    () => recentIds.map((id) => allTracks.find((t) => t.id === id)).filter(Boolean),
    [recentIds, allTracks]
  );

  const activePlaylist = activeView.startsWith('playlist:')
    ? playlists.find((pl) => pl.id === activeView.replace('playlist:', ''))
    : null;

  const activePlaylistTracks = useMemo(() => {
    if (!activePlaylist) return [];
    return activePlaylist.trackIds
      .map((id) => allTracks.find((t) => t.id === id))
      .filter(Boolean);
  }, [activePlaylist, allTracks]);

  return (
    <div className="app-shell">
      <AnimatedBackground isPlaying={isPlaying} />

      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
        onLoadedMetadata={() => {
          if (audioRef.current?.duration && Number.isFinite(audioRef.current.duration)) {
            setDuration(audioRef.current.duration);
          }
        }}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onEnded={handleNext}
      />

      <div className="app-layout">
        <Sidebar
          activeView={activeView}
          onNavigate={navigateTo}
          playlists={playlists}
          favoritesCount={favoriteTracks.length}
          recentCount={recentTracks.length}
          uploadedCount={uploadedTracks.length}
          onOpenCreatePlaylist={() => setShowCreatePlaylist(true)}
          onDeletePlaylist={handleDeletePlaylist}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <div className="main-area">
          <Header
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onOpenUpload={() => setShowUploadModal(true)}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            canGoBack={viewHistory.length > 0 || Boolean(selectedArtistId || selectedAlbumId)}
            onGoBack={goBack}
          />

          <main className="main-scroll">
            {activeView === 'home' && (
              <HomeView
                tracks={allTracks}
                popularTracks={popularTracks}
                recentTracks={recentTracks}
                categories={CATEGORIES}
                albums={ALBUMS}
                artists={ARTISTS}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                favorites={favorites}
                onPlayTrack={handlePlayTrack}
                onShufflePlay={handleShufflePlay}
                onToggleFavorite={toggleFavorite}
                onAddToPlaylist={(t) => setTrackForPlaylist(t)}
                onSelectCategory={handleSelectCategory}
                onOpenAlbum={handleOpenAlbum}
                onOpenArtist={handleOpenArtist}
              />
            )}

            {activeView === 'search' && (
              <SearchView
                query={searchQuery}
                onQueryChange={setSearchQuery}
                tracks={allTracks}
                artists={ARTISTS}
                albums={ALBUMS}
                categories={CATEGORIES}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                favorites={favorites}
                onPlayTrack={handlePlayTrack}
                onToggleFavorite={toggleFavorite}
                onAddToPlaylist={(t) => setTrackForPlaylist(t)}
                onOpenArtist={handleOpenArtist}
                onOpenAlbum={handleOpenAlbum}
                onSelectCategory={handleSelectCategory}
              />
            )}

            {activeView === 'categories' && (
              <CategoriesView
                categories={CATEGORIES}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                tracks={allTracks}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                favorites={favorites}
                onPlayTrack={handlePlayTrack}
                onToggleFavorite={toggleFavorite}
                onAddToPlaylist={(t) => setTrackForPlaylist(t)}
                onOpenArtist={handleOpenArtist}
                onOpenAlbum={handleOpenAlbum}
              />
            )}

            {activeView === 'explore' && (
              <ArtistsAlbumsView
                artists={ARTISTS}
                albums={ALBUMS}
                tracks={allTracks}
                selectedArtistId={selectedArtistId}
                selectedAlbumId={selectedAlbumId}
                onSelectArtist={handleOpenArtist}
                onSelectAlbum={handleOpenAlbum}
                onClearSelection={() => {
                  setSelectedArtistId(null);
                  setSelectedAlbumId(null);
                }}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                favorites={favorites}
                onPlayTrack={handlePlayTrack}
                onShufflePlay={handleShufflePlay}
                onToggleFavorite={toggleFavorite}
                onAddToPlaylist={(t) => setTrackForPlaylist(t)}
              />
            )}

            {activeView === 'favorites' && (
              <LibraryView
                mode="favorites"
                tracks={favoriteTracks}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                favorites={favorites}
                onPlayTrack={handlePlayTrack}
                onShufflePlay={handleShufflePlay}
                onToggleFavorite={toggleFavorite}
                onAddToPlaylist={(t) => setTrackForPlaylist(t)}
                onOpenArtist={handleOpenArtist}
                onOpenAlbum={handleOpenAlbum}
              />
            )}

            {activeView === 'recent' && (
              <LibraryView
                mode="recent"
                tracks={recentTracks}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                favorites={favorites}
                onPlayTrack={handlePlayTrack}
                onShufflePlay={handleShufflePlay}
                onToggleFavorite={toggleFavorite}
                onAddToPlaylist={(t) => setTrackForPlaylist(t)}
                onOpenArtist={handleOpenArtist}
                onOpenAlbum={handleOpenAlbum}
              />
            )}

            {activeView === 'uploaded' && (
              <LibraryView
                mode="uploaded"
                tracks={uploadedTracks}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                favorites={favorites}
                onPlayTrack={handlePlayTrack}
                onShufflePlay={handleShufflePlay}
                onToggleFavorite={toggleFavorite}
                onAddToPlaylist={(t) => setTrackForPlaylist(t)}
                onOpenUpload={() => setShowUploadModal(true)}
                onOpenArtist={handleOpenArtist}
                onOpenAlbum={handleOpenAlbum}
              />
            )}

            {activePlaylist && (
              <LibraryView
                mode="playlist"
                playlist={activePlaylist}
                tracks={activePlaylistTracks}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                favorites={favorites}
                onPlayTrack={handlePlayTrack}
                onShufflePlay={handleShufflePlay}
                onToggleFavorite={toggleFavorite}
                onAddToPlaylist={(t) => setTrackForPlaylist(t)}
                onRemoveFromPlaylist={handleRemoveTrackFromPlaylist}
                onDeletePlaylist={handleDeletePlaylist}
                onOpenArtist={handleOpenArtist}
                onOpenAlbum={handleOpenAlbum}
              />
            )}
          </main>
        </div>

        <QueueDrawer
          isOpen={showQueue}
          onClose={() => setShowQueue(false)}
          queue={queue}
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          onPlayTrack={handlePlayTrack}
        />
      </div>

      <PlayerBar
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        isBuffering={isBuffering}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMuted={isMuted}
        shuffle={shuffle}
        repeatMode={repeatMode}
        isFavorite={currentTrack ? favorites.includes(currentTrack.id) : false}
        onTogglePlay={() => currentTrack && setIsPlaying((p) => !p)}
        onNext={handleNext}
        onPrev={handlePrev}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleMute={() => setIsMuted((m) => !m)}
        onToggleShuffle={() => setShuffle((s) => !s)}
        onCycleRepeat={handleCycleRepeat}
        onToggleFavorite={toggleFavorite}
        onToggleQueue={() => setShowQueue((q) => !q)}
        showQueue={showQueue}
      />

      {showCreatePlaylist && (
        <CreatePlaylistModal
          onClose={() => setShowCreatePlaylist(false)}
          onCreate={handleCreatePlaylist}
        />
      )}

      {trackForPlaylist && (
        <AddToPlaylistModal
          track={trackForPlaylist}
          playlists={playlists}
          onClose={() => setTrackForPlaylist(null)}
          onAddTrack={handleAddTrackToPlaylist}
          onCreateNew={() => setShowCreatePlaylist(true)}
        />
      )}

      {showUploadModal && (
        <UploadModal
          onClose={() => setShowUploadModal(false)}
          onUploadTracks={handleUploadTracks}
        />
      )}

      {toast && <div className="toast-notification">{toast}</div>}
    </div>
  );
}
