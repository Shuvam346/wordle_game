import React from 'react';

/**
 * Displays temporary status messages (validation errors, win praises, answer reveal).
 */
export default function Toast({ message }) {
  return (
    <div className="toast-container" role="status" aria-live="polite">
      {message && <div className="toast">{message}</div>}
    </div>
  );
}
