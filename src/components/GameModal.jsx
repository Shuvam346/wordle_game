import React from 'react';
import Modal from './Modal';
import { GAME_STATUS, MAX_ATTEMPTS } from '../hooks/useGameLogic';

/**
 * Game-over summary modal shown when the player wins or runs out of attempts.
 */
export default function GameModal({
  gameStatus,
  solutionWord,
  attemptsUsed,
  stats,
  onNewGame,
  onOpenStats,
  onClose,
}) {
  const isWin = gameStatus === GAME_STATUS.WON;
  const winRate =
    stats.gamesPlayed > 0
      ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
      : 0;

  return (
    <Modal title={isWin ? 'Puzzle Solved!' : 'Game Over'} onClose={onClose}>
      <div className="gameover-summary">
        <p className="gameover-subtitle">
          {isWin
            ? `You guessed the word in ${attemptsUsed} of ${MAX_ATTEMPTS} ${
                attemptsUsed === 1 ? 'attempt' : 'attempts'
              }.`
            : `You used all ${MAX_ATTEMPTS} attempts. Better luck next round!`}
        </p>

        <div className="solution-reveal">
          <span className="solution-reveal__label">The word was</span>
          <div className="solution-reveal__tiles" aria-label={`Solution: ${solutionWord}`}>
            {solutionWord.split('').map((letter, idx) => (
              <div
                key={idx}
                className={`tile tile--mini ${isWin ? 'correct' : 'filled'}`}
              >
                {letter}
              </div>
            ))}
          </div>
        </div>

        <div className="stats-summary-grid stats-summary-grid--compact">
          <div className="stat-box">
            <span className="stat-box__value">{stats.gamesPlayed}</span>
            <span className="stat-box__label">Played</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__value">{winRate}%</span>
            <span className="stat-box__label">Win %</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__value">{stats.currentStreak}</span>
            <span className="stat-box__label">Streak</span>
          </div>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={onNewGame}
          >
            Play Again
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onOpenStats}
          >
            View Statistics
          </button>
        </div>
      </div>
    </Modal>
  );
}
