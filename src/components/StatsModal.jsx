import React from 'react';
import Modal from './Modal';
import { GAME_STATUS } from '../hooks/useGameLogic';

/**
 * Displays persistent win/loss statistics and guess distribution chart.
 */
export default function StatsModal({
  stats,
  gameStatus,
  lastAttemptsUsed,
  onNewGame,
  onResetStats,
  onClose,
}) {
  const winRate =
    stats.gamesPlayed > 0
      ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
      : 0;

  const distributionEntries = [1, 2, 3, 4, 5, 6];
  const maxDistribution = Math.max(
    1,
    ...distributionEntries.map((attempt) => stats.guessDistribution[attempt] || 0)
  );

  return (
    <Modal title="Statistics" onClose={onClose}>
      <div className="stats-content">
        <div className="stats-summary-grid">
          <div className="stat-box">
            <span className="stat-box__value">{stats.gamesPlayed}</span>
            <span className="stat-box__label">Played</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__value">{stats.gamesWon}</span>
            <span className="stat-box__label">Wins</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__value">{stats.gamesLost}</span>
            <span className="stat-box__label">Losses</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__value">{winRate}%</span>
            <span className="stat-box__label">Win %</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__value">{stats.currentStreak}</span>
            <span className="stat-box__label">Current Streak</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__value">{stats.maxStreak}</span>
            <span className="stat-box__label">Max Streak</span>
          </div>
        </div>

        <div className="distribution-section">
          <h3 className="help-section-title">Guess Distribution</h3>
          <div className="distribution-list">
            {distributionEntries.map((attempt) => {
              const count = stats.guessDistribution[attempt] || 0;
              const widthPercent =
                count > 0 ? Math.max(8, Math.round((count / maxDistribution) * 100)) : 8;
              const isHighlighted =
                gameStatus === GAME_STATUS.WON && lastAttemptsUsed === attempt;

              return (
                <div key={attempt} className="distribution-row">
                  <span className="distribution-row__label">{attempt}</span>
                  <div className="distribution-row__track">
                    <div
                      className={`distribution-row__bar ${
                        isHighlighted
                          ? 'distribution-row__bar--highlight'
                          : count === 0
                            ? 'distribution-row__bar--empty'
                            : ''
                      }`}
                      style={{ width: `${widthPercent}%` }}
                    >
                      {count}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="modal-actions">
          {gameStatus !== GAME_STATUS.IN_PROGRESS && (
            <button type="button" className="btn btn--primary" onClick={onNewGame}>
              Play Again
            </button>
          )}
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onResetStats}
          >
            Reset Stats
          </button>
        </div>
      </div>
    </Modal>
  );
}
