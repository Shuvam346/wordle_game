import React from 'react';

/**
 * Clean top navigation bar with game title and action buttons.
 */
export default function Header({
  hardMode,
  onOpenHelp,
  onOpenStats,
  onOpenSettings,
  onRestart,
}) {
  return (
    <header className="header">
      <div className="header__group header__group--left">
        <button
          type="button"
          className="icon-button"
          onClick={onOpenHelp}
          aria-label="How to play"
          title="How to play"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.6-2.4 2-2.4 3.4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="12" cy="17.2" r="1.1" fill="currentColor" />
          </svg>
        </button>

        <button
          type="button"
          className="icon-button"
          onClick={onRestart}
          aria-label="Start new game"
          title="New game"
        >
          <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
            <path
              d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 4v4.5h-4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="header__title-wrap">
        <h1 className="header__title">WORDLE</h1>
        {hardMode && <span className="header__badge">HARD</span>}
      </div>

      <div className="header__group header__group--right">
        <button
          type="button"
          className="icon-button"
          onClick={onOpenStats}
          aria-label="Statistics"
          title="Statistics"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <rect x="4" y="12" width="4" height="8" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <rect x="10" y="5" width="4" height="15" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <rect x="16" y="9" width="4" height="11" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>

        <button
          type="button"
          className="icon-button"
          onClick={onOpenSettings}
          aria-label="Settings"
          title="Settings"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
