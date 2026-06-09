import React from 'react';
import { Menu, Search, Grid, List, Settings, RotateCw, Moon, Sun, X } from 'lucide-react';
import './Header.css';

const Header = ({
  onMenuToggle,
  theme,
  setTheme,
  searchQuery,
  setSearchQuery,
  viewMode,
  setViewMode
}) => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="icon-button menu-btn" onClick={onMenuToggle} title="Main menu">
          <Menu size={22} />
        </button>
        <div className="logo-section">
          <img src="/google-keep-icon.png" alt="Keep" className="logo-img" onError={(e) => e.target.style.display = 'none'} />
          <span className="logo-text">Keep</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-bar">
          <button className="icon-button"><Search size={20} /></button>
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="icon-button" onClick={() => setSearchQuery('')}>
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <div className="header-right">
        <button className="icon-button" title="Refresh" onClick={() => window.location.reload()}>
          <RotateCw size={20} />
        </button>

        <button
          className="icon-button"
          title={viewMode === 'grid' ? "List view" : "Grid view"}
          onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
        >
          {viewMode === 'grid' ? <List size={20} /> : <Grid size={20} />}
        </button>

        <button className="icon-button" title="Settings">
          <Settings size={20} />
        </button>

        <div className="profile-actions">
          <button
            className="icon-button theme-toggle"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            title="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <div className="user-avatar">?</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
