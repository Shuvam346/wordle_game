import React from 'react';
import Row from './Row';
import { MAX_ATTEMPTS, GAME_STATUS } from '../hooks/useGameLogic';

/**
 * Renders the permanent 6x5 Wordle board:
 * - Past submitted guesses
 * - Active current guess row
 * - Remaining empty future rows
 */
export default function GameBoard({
  pastGuesses,
  currentGuess,
  gameStatus,
  shakeRowIndex,
  revealingRowIndex,
  winRowIndex,
}) {
  const rows = Array.from({ length: MAX_ATTEMPTS }, (_, rowIndex) => {
    const submittedGuess = pastGuesses[rowIndex];

    if (submittedGuess) {
      return (
        <Row
          key={rowIndex}
          letters={submittedGuess.word}
          evaluation={submittedGuess.evaluation}
          isRevealing={revealingRowIndex === rowIndex}
          isWinning={winRowIndex === rowIndex}
        />
      );
    }

    const isCurrentRow =
      rowIndex === pastGuesses.length && gameStatus === GAME_STATUS.IN_PROGRESS;

    return (
      <Row
        key={rowIndex}
        letters={isCurrentRow ? currentGuess : ''}
        isActive={isCurrentRow}
        isShaking={shakeRowIndex === rowIndex}
      />
    );
  });

  return (
    <div className="board-wrapper">
      <div className="game-board" role="grid" aria-label="Wordle game board">
        {rows}
      </div>
    </div>
  );
}
