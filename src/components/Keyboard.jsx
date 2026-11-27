import React from 'react';
import Key from './Key';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
];

/**
 * Three-row QWERTY on-screen keyboard synchronized with letter evaluation colors.
 */
export default function Keyboard({
  letterStatuses,
  onKeyPress,
  isGameOver,
}) {
  return (
    <section className="keyboard" aria-label="On-screen keyboard">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((keyLabel) => (
            <Key
              key={keyLabel}
              label={keyLabel}
              status={letterStatuses[keyLabel] || ''}
              onPress={onKeyPress}
              disabled={isGameOver}
            />
          ))}
        </div>
      ))}
    </section>
  );
}
