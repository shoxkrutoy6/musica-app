import {
  SearchIcon,
  UploadIcon,
  CloseIcon,
  MenuIcon,
  ChevronLeftIcon,
} from './Icons';

export default function Header({
  searchQuery,
  onSearchChange,
  onOpenUpload,
  onOpenMobileMenu,
  canGoBack,
  onGoBack,
}) {
  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Открыть меню"
        >
          <MenuIcon size={22} />
        </button>

        {canGoBack && (
          <button
            type="button"
            className="header-back-btn"
            onClick={onGoBack}
            aria-label="Назад"
            title="Назад"
          >
            <ChevronLeftIcon size={20} />
          </button>
        )}

        <div className="header-search-wrap">
          <span className="header-search-icon">
            <SearchIcon size={17} />
          </span>
          <input
            type="text"
            className="header-search-input"
            placeholder="Поиск треков, исполнителей, альбомов..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Поиск музыки"
          />
          {searchQuery && (
            <button
              type="button"
              className="header-search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Очистить поиск"
            >
              <CloseIcon size={15} />
            </button>
          )}
        </div>
      </div>

      <div className="header-right">
        <button
          type="button"
          className="upload-header-btn"
          onClick={onOpenUpload}
        >
          <UploadIcon size={17} />
          <span>Загрузить MP3</span>
        </button>

        <div className="user-pill" title="SONORA PRO аккаунт">
          <span className="user-avatar">S</span>
          <span className="user-name">SONORA PRO</span>
        </div>
      </div>
    </header>
  );
}
