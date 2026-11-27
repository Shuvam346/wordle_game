import React from 'react';
import Tile from './Tile';
import { WORD_LENGTH } from '../hooks/useGameLogic';

/**
 * Represents one 5-tile attempt row on the game board.
 */
export default function Row({
  letters = '',
  evaluation = [],
  isActive = false,
  isShaking = false,
  isRevealing = false,
  isWinning = false,
}) {
  const rowClassNames = [
    'board-row',
    isActive ? 'current' : '',
    isShaking ? 'board-row--shake' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const tiles = Array.from({ length: WORD_LENGTH }, (_, index) => {
    const letter = letters[index] || '';
    const status = evaluation[index] || '';

    return (
      <Tile
        key={index}
        letter={letter}
        status={status}
        isActive={isActive}
        isRevealing={isRevealing}
        isWinning={isWinning}
        position={index}
      />
    );
  });

  return (
    <div className={rowClassNames} role="row">
      {tiles}
    </div>
  );
}
