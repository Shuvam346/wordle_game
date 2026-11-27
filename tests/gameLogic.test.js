import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateGuess,
  mergeKeyboardStatuses,
  validateHardModeGuess,
  LETTER_STATUS,
} from '../src/utils/evaluateGuess.js';
import { SOLUTION_WORDS, VALID_WORDS, isValidWord, getRandomSolution } from '../src/data/words.js';

const { CORRECT, PRESENT, ABSENT } = LETTER_STATUS;

test('word dictionary integrity: all words are 5 uppercase letters', () => {
  assert.ok(SOLUTION_WORDS.length >= 300, 'Expected at least 300 solution words');
  for (const word of SOLUTION_WORDS) {
    assert.match(word, /^[A-Z]{5}$/, `Invalid solution word: ${word}`);
    assert.ok(VALID_WORDS.has(word), `Solution word missing from VALID_WORDS: ${word}`);
  }
  for (const word of VALID_WORDS) {
    assert.match(word, /^[A-Z]{5}$/, `Invalid dictionary word: ${word}`);
  }
});

test('isValidWord accepts valid words case-insensitively and rejects invalid ones', () => {
  assert.equal(isValidWord('crane'), true);
  assert.equal(isValidWord('CRANE'), true);
  assert.equal(isValidWord('adieu'), true);
  assert.equal(isValidWord('ZZZZZ'), false);
  assert.equal(isValidWord('ABC'), false);
});

test('getRandomSolution picks a valid solution and avoids immediate repeat', () => {
  const first = getRandomSolution();
  assert.ok(SOLUTION_WORDS.includes(first));
  for (let i = 0; i < 20; i += 1) {
    const next = getRandomSolution(first);
    assert.notEqual(next, first);
    assert.ok(SOLUTION_WORDS.includes(next));
  }
});

test('evaluateGuess handles exact match and complete miss', () => {
  assert.deepEqual(evaluateGuess('CRANE', 'CRANE'), [CORRECT, CORRECT, CORRECT, CORRECT, CORRECT]);
  assert.deepEqual(evaluateGuess('PLUMB', 'CRANE'), [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT]);
});

test('evaluateGuess handles duplicate letters without over-counting yellow tiles', () => {
  // Solution has one E (at index 4). Guess SPEED has two E's (indices 2 and 3).
  // Only one E should be marked present, the second must be absent.
  assert.deepEqual(evaluateGuess('SPEED', 'CRANE'), [ABSENT, ABSENT, PRESENT, ABSENT, ABSENT]);

  // Solution has one E (index 4). Guess EERIE has E at 0, 1, 4.
  // Index 4 is CORRECT, so indices 0 and 1 must both be ABSENT.
  assert.deepEqual(evaluateGuess('EERIE', 'CRANE'), [ABSENT, ABSENT, PRESENT, ABSENT, CORRECT]);

  // Solution has two L's (HELLO -> indices 2, 3). Guess LLAMA has two L's (indices 0, 1).
  assert.deepEqual(evaluateGuess('LLAMA', 'HELLO'), [PRESENT, PRESENT, ABSENT, ABSENT, ABSENT]);

  // Solution: ROBOT (two O's at 1 and 3, R at 0). Guess: FLOOR (two O's at 2 and 3, R at 4).
  // Index 3 is CORRECT (O === O). Remaining O at index 1 in ROBOT -> index 2 in FLOOR is PRESENT.
  // R at index 4 in FLOOR matches R at index 0 in ROBOT -> PRESENT.
  assert.deepEqual(evaluateGuess('FLOOR', 'ROBOT'), [ABSENT, ABSENT, PRESENT, CORRECT, PRESENT]);
});

test('mergeKeyboardStatuses strictly respects GREEN > YELLOW > GRAY > DEFAULT priority', () => {
  let map = {};
  // First guess: STARE against CRANE -> S(absent), T(absent), A(correct), R(present), E(correct)
  map = mergeKeyboardStatuses(map, 'STARE', [ABSENT, ABSENT, CORRECT, PRESENT, CORRECT]);
  assert.equal(map.S, ABSENT);
  assert.equal(map.A, CORRECT);
  assert.equal(map.R, PRESENT);
  assert.equal(map.E, CORRECT);

  // Second guess tries A in wrong spot (present) and E in wrong spot (absent) -> must NOT downgrade
  map = mergeKeyboardStatuses(map, 'AIMED', [PRESENT, ABSENT, ABSENT, ABSENT, ABSENT]);
  assert.equal(map.A, CORRECT, 'GREEN must never downgrade to YELLOW');
  assert.equal(map.E, CORRECT, 'GREEN must never downgrade to ABSENT');

  // R was YELLOW, gets guessed in an absent duplicate slot -> must NOT downgrade to GRAY
  map = mergeKeyboardStatuses(map, 'RULER', [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT]);
  assert.equal(map.R, PRESENT, 'YELLOW must never downgrade to GRAY');

  // R gets guessed in right spot -> upgrades YELLOW to GREEN
  map = mergeKeyboardStatuses(map, 'BRING', [ABSENT, CORRECT, ABSENT, ABSENT, ABSENT]);
  assert.equal(map.R, CORRECT, 'YELLOW should upgrade to GREEN');
});

test('validateHardModeGuess enforces revealed green and yellow hints', () => {
  const pastGuesses = [
    {
      word: 'CRANE',
      evaluation: [ABSENT, CORRECT, ABSENT, ABSENT, PRESENT],
    },
  ];
  assert.equal(validateHardModeGuess('TRIED', pastGuesses), null);
  assert.equal(validateHardModeGuess('SPITE', pastGuesses), '2nd letter must be R');
  assert.equal(validateHardModeGuess('BRING', pastGuesses), 'Guess must contain E');
});
