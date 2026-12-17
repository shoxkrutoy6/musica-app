import {
  HomeIcon,
  SearchIcon,
  GridIcon,
  DiscIcon,
  HeartIcon,
  ClockIcon,
  UploadIcon,
  PlusIcon,
  MusicNoteIcon,
  TrashIcon,
  CloseIcon,
} from './Icons';

export default function Sidebar({
  activeView,
  onNavigate,
  playlists,
  favoritesCount,
  recentCount,
  uploadedCount,
  onOpenCreatePlaylist,
  onDeletePlaylist,
  mobileOpen,
  onCloseMobile,
}) {
  const navItems = [
    { id: 'home', label: 'Главная', icon: HomeIcon },
    { id: 'search', label: 'Поиск', icon: SearchIcon },
    { id: 'categories', label: 'Категории', icon: GridIcon },
    { id: 'explore', label: 'Альбомы и артисты', icon: DiscIcon },
  ];

  const libraryItems = [
    { id: 'favorites', label: 'Избранное', icon: HeartIcon, badge: favoritesCount },
    { id: 'recent', label: 'Недавно прослушанные', icon: ClockIcon, badge: recentCount },
    { id: 'uploaded', label: 'Мои MP3-файлы', icon: UploadIcon, badge: uploadedCount },
  ];

  const handleNav = (viewId) => {
    onNavigate(viewId);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && <div className="sidebar-backdrop" onClick={onCloseMobile} />}
      <aside className={`sidebar ${mobileOpen ? 'is-open' : ''}`}>
        <div className="sidebar-header">
          <button type="button" className="brand-btn" onClick={() => handleNav('home')}>
            <span className="brand-logo">
              <MusicNoteIcon size={20} />
            </span>
            <span className="brand-text">
              <span className="brand-name">SONORA</span>
              <span className="brand-sub">MUSIC</span>
            </span>
          </button>
          <button
            type="button"
            className="mobile-close-btn"
            onClick={onCloseMobile}
            aria-label="Закрыть меню"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <nav className="sidebar-section" aria-label="Основная навигация">
          <div className="sidebar-label">Меню</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <nav className="sidebar-section" aria-label="Медиатека">
          <div className="sidebar-label">Медиатека</div>
          {libraryItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                <Icon size={19} filled={item.id === 'favorites' && isActive} />
                <span className="nav-item-text">{item.label}</span>
                {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-section playlists-section">
          <div className="sidebar-label-row">
            <span className="sidebar-label">Плейлисты</span>
            <button
              type="button"
              className="icon-add-btn"
              onClick={onOpenCreatePlaylist}
              title="Создать плейлист"
              aria-label="Создать плейлист"
            >
              <PlusIcon size={16} />
            </button>
          </div>

          <button
            type="button"
            className="create-playlist-cta"
            onClick={onOpenCreatePlaylist}
          >
            <PlusIcon size={16} />
            <span>Создать плейлист</span>
          </button>

          <div className="playlists-scroll">
            {playlists.length === 0 ? (
              <p className="empty-playlists-hint">
                Пока нет плейлистов. Создайте свой первый микс!
              </p>
            ) : (
              playlists.map((pl) => {
                const viewKey = `playlist:${pl.id}`;
                const isActive = activeView === viewKey;
                return (
                  <div
                    key={pl.id}
                    className={`playlist-nav-row ${isActive ? 'is-active' : ''}`}
                  >
                    <button
                      type="button"
                      className="playlist-nav-btn"
                      onClick={() => handleNav(viewKey)}
                    >
                      <span
                        className="playlist-dot"
                        style={{ background: pl.color || 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
                      />
                      <span className="playlist-nav-name">{pl.name}</span>
                      <span className="playlist-nav-count">{pl.trackIds.length}</span>
                    </button>
                    <button
                      type="button"
                      className="playlist-del-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeletePlaylist(pl.id);
                      }}
                      title="Удалить плейлист"
                      aria-label={`Удалить ${pl.name}`}
                    >
                      <TrashIcon size={14} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
