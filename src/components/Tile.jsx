import React from 'react';
import { WORD_LENGTH } from '../hooks/useGameLogic';

/**
 * Single letter tile on the 6x5 Wordle board.
 */
export default function Tile({
  letter = '',
  status = '',
  isActive = false,
  isRevealing = false,
  isWinning = false,
  position = 0,
}) {
  const tileStateClass = status || (letter ? 'filled' : 'empty');

  const classNames = [
    'tile',
    tileStateClass,
    isActive ? 'active' : '',
    isRevealing ? 'tile--reveal' : '',
    isWinning ? 'tile--bounce' : '',
    isRevealing || isWinning ? `tile--delay-${position}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const statusLabel = status || (letter ? 'entered' : 'empty');

  return (
    <div
      className={classNames}
      role="gridcell"
      aria-label={`Letter ${position + 1}: ${letter || 'blank'}, ${statusLabel}`}
    >
      {letter}
    </div>
  );
}

export { WORD_LENGTH };
