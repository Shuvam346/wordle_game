/**
 * Possible evaluation states for each tile and keyboard key.
 * Priority order: correct (green) > present (yellow) > absent (gray) > default.
 */
export const LETTER_STATUS = {
  CORRECT: 'correct',
  PRESENT: 'present',
  ABSENT: 'absent',
};

const STATUS_PRIORITY = {
  [LETTER_STATUS.CORRECT]: 3,
  [LETTER_STATUS.PRESENT]: 2,
  [LETTER_STATUS.ABSENT]: 1,
};

/**
 * Evaluates a 5-letter guess against the 5-letter solution using a two-pass algorithm.
 *
 * Pass 1: Identify exact positional matches ("correct") and count remaining
 *         unmatched letters in the solution.
 * Pass 2: For non-exact positions, mark "present" only if that letter still has
 *         an unused occurrence remaining in the solution; otherwise mark "absent".
 *
 * This guarantees duplicate letters are never over-counted as yellow.
 *
 * @param {string} guess - 5-letter uppercase guess.
 * @param {string} solution - 5-letter uppercase solution.
 * @returns {Array<'correct' | 'present' | 'absent'>} Evaluation per tile.
 */
export function evaluateGuess(guess, solution) {
  const normalizedGuess = guess.toUpperCase();
  const normalizedSolution = solution.toUpperCase();
  const result = new Array(normalizedSolution.length).fill(LETTER_STATUS.ABSENT);
  const remainingCounts = {};

  // Pass 1: Mark exact matches and count unmatched solution letters.
  for (let i = 0; i < normalizedSolution.length; i += 1) {
    const solutionChar = normalizedSolution[i];
    if (normalizedGuess[i] === solutionChar) {
      result[i] = LETTER_STATUS.CORRECT;
    } else {
      remainingCounts[solutionChar] = (remainingCounts[solutionChar] || 0) + 1;
    }
  }

  // Pass 2: Mark misplaced letters only when unaccounted occurrences remain.
  for (let i = 0; i < normalizedGuess.length; i += 1) {
    if (result[i] === LETTER_STATUS.CORRECT) {
      continue;
    }

    const guessChar = normalizedGuess[i];
    if (remainingCounts[guessChar] > 0) {
      result[i] = LETTER_STATUS.PRESENT;
      remainingCounts[guessChar] -= 1;
    }
  }

  return result;
}

/**
 * Merges a new guess evaluation into the existing keyboard letter status map
 * while preserving the strict priority: GREEN > YELLOW > GRAY > DEFAULT.
 *
 * @param {Record<string, string>} currentStatuses
 * @param {string} guess
 * @param {Array<'correct' | 'present' | 'absent'>} evaluation
 * @returns {Record<string, string>} Updated keyboard status map.
 */
export function mergeKeyboardStatuses(currentStatuses, guess, evaluation) {
  const nextStatuses = { ...currentStatuses };
  const normalizedGuess = guess.toUpperCase();

  for (let i = 0; i < normalizedGuess.length; i += 1) {
    const letter = normalizedGuess[i];
    const nextStatus = evaluation[i];
    const existingPriority = STATUS_PRIORITY[nextStatuses[letter]] || 0;
    const nextPriority = STATUS_PRIORITY[nextStatus] || 0;

    if (nextPriority > existingPriority) {
      nextStatuses[letter] = nextStatus;
    }
  }

  return nextStatuses;
}

/**
 * Optional Hard Mode validator:
 * Ensures all previously revealed green letters stay in place and yellow letters are reused.
 * Returns null if valid, or a user-friendly hint string if violated.
 */
export function validateHardModeGuess(guess, pastGuesses) {
  const normalizedGuess = guess.toUpperCase();
  const ordinalLabels = ['1st', '2nd', '3rd', '4th', '5th'];

  for (const past of pastGuesses) {
    for (let i = 0; i < past.word.length; i += 1) {
      const letter = past.word[i];
      const status = past.evaluation[i];

      if (status === LETTER_STATUS.CORRECT && normalizedGuess[i] !== letter) {
        return `${ordinalLabels[i]} letter must be ${letter}`;
      }
    }

    // Count required minimum occurrences (correct + present) per letter from this past guess.
    const requiredCounts = {};
    for (let i = 0; i < past.word.length; i += 1) {
      const letter = past.word[i];
      const status = past.evaluation[i];
      if (status === LETTER_STATUS.CORRECT || status === LETTER_STATUS.PRESENT) {
        requiredCounts[letter] = (requiredCounts[letter] || 0) + 1;
      }
    }

    for (const [letter, requiredCount] of Object.entries(requiredCounts)) {
      const countInGuess = normalizedGuess.split('').filter((ch) => ch === letter).length;
      if (countInGuess < requiredCount) {
        return `Guess must contain ${letter}`;
      }
    }
  }

  return null;
}
