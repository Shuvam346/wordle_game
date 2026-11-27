import React from 'react';

/**
 * Single interactive key on the virtual QWERTY keyboard.
 */
export default function Key({ label, status = '', onPress, disabled = false }) {
  const isSpecial = label === 'ENTER' || label === 'BACKSPACE';

  const classNames = [
    'key',
    isSpecial ? 'key--wide' : '',
    status || '',
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel =
    label === 'BACKSPACE'
      ? 'Backspace'
      : label === 'ENTER'
        ? 'Enter'
        : status
          ? `${label}, ${status}`
          : label;

  return (
    <button
      type="button"
      className={classNames}
      onClick={() => onPress(label)}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {label === 'BACKSPACE' ? (
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M17 9.5l-5 5m0-5l5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        label
      )}
    </button>
  );
}
