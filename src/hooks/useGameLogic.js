import { useState, useEffect, useCallback, useRef } from 'react';
import { getRandomSolution, isValidWord } from '../data/words';
import {
  evaluateGuess,
  mergeKeyboardStatuses,
  validateHardModeGuess,
} from '../utils/evaluateGuess';

export const WORD_LENGTH = 5;
export const MAX_ATTEMPTS = 6;

export const GAME_STATUS = {
  IN_PROGRESS: 'IN_PROGRESS',
  WON: 'WON',
  LOST: 'LOST',
};

export const MODAL_TYPES = {
  NONE: null,
  HELP: 'help',
  STATS: 'stats',
  SETTINGS: 'settings',
  GAMEOVER: 'gameover',
};

const STATS_STORAGE_KEY = 'wordle_clone_stats_v1';
const SETTINGS_STORAGE_KEY = 'wordle_clone_settings_v1';

const WIN_MESSAGES = [
  'Genius!',
  'Magnificent!',
  'Impressive!',
  'Splendid!',
  'Great!',
  'Phew!',
];

const DEFAULT_STATS = {
  gamesPlayed: 0,
  gamesWon: 0,
  gamesLost: 0,
  currentStreak: 0,
  maxStreak: 0,
  guessDistribution: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
  },
};

const DEFAULT_SETTINGS = {
  hardMode: false,
  darkTheme: false,
  highContrast: false,
};

function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing write errors gracefully.
  }
}

/**
 * Centralized game state & input management hook for Wordle.
 */
export function useGameLogic() {
  const [solutionWord, setSolutionWord] = useState(() => getRandomSolution());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.IN_PROGRESS);
  const [keyboardLetterStatuses, setKeyboardLetterStatuses] = useState({});
  const [activeModal, setActiveModal] = useState(MODAL_TYPES.NONE);

  const [toastMessage, setToastMessage] = useState('');
  const [shakeRowIndex, setShakeRowIndex] = useState(null);
  const [revealingRowIndex, setRevealingRowIndex] = useState(null);
  const [winRowIndex, setWinRowIndex] = useState(null);

  const [stats, setStats] = useState(() => loadFromStorage(STATS_STORAGE_KEY, DEFAULT_STATS));
  const [settings, setSettings] = useState(() =>
    loadFromStorage(SETTINGS_STORAGE_KEY, DEFAULT_SETTINGS)
  );

  // Refs for cleanup of scheduled UI timers.
  const toastTimerRef = useRef(null);
  const shakeTimerRef = useRef(null);
  const revealTimerRef = useRef(null);
  const bounceTimerRef = useRef(null);
  const modalTimerRef = useRef(null);

  const clearAllTimers = useCallback(() => {
    clearTimeout(toastTimerRef.current);
    clearTimeout(shakeTimerRef.current);
    clearTimeout(revealTimerRef.current);
    clearTimeout(bounceTimerRef.current);
    clearTimeout(modalTimerRef.current);
  }, []);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  // Persist stats and settings to localStorage whenever they change.
  useEffect(() => {
    saveToStorage(STATS_STORAGE_KEY, stats);
  }, [stats]);

  useEffect(() => {
    saveToStorage(SETTINGS_STORAGE_KEY, settings);
  }, [settings]);

  // Apply theme and colorblind mode attributes on <html> for clean CSS theming.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', settings.darkTheme ? 'dark' : 'light');
    root.setAttribute('data-contrast', settings.highContrast ? 'high' : 'normal');
  }, [settings.darkTheme, settings.highContrast]);

  const showToast = useCallback((message, duration = 2000) => {
    clearTimeout(toastTimerRef.current);
    setToastMessage(message);

    if (duration > 0) {
      toastTimerRef.current = setTimeout(() => {
        setToastMessage('');
      }, duration);
    }
  }, []);

  const triggerRowShake = useCallback((rowIndex) => {
    clearTimeout(shakeTimerRef.current);
    // Reset briefly so repeated invalid submissions re-trigger the CSS animation.
    setShakeRowIndex(null);
    requestAnimationFrame(() => {
      setShakeRowIndex(rowIndex);
    });
    shakeTimerRef.current = setTimeout(() => {
      setShakeRowIndex(null);
    }, 550);
  }, []);

  const recordGameOutcome = useCallback((won, attemptsUsed) => {
    setStats((prev) => {
      const nextGamesPlayed = prev.gamesPlayed + 1;
      const nextGamesWon = won ? prev.gamesWon + 1 : prev.gamesWon;
      const nextGamesLost = won ? prev.gamesLost : prev.gamesLost + 1;
      const nextCurrentStreak = won ? prev.currentStreak + 1 : 0;
      const nextMaxStreak = Math.max(prev.maxStreak, nextCurrentStreak);
      const nextDistribution = { ...prev.guessDistribution };

      if (won && attemptsUsed >= 1 && attemptsUsed <= MAX_ATTEMPTS) {
        nextDistribution[attemptsUsed] = (nextDistribution[attemptsUsed] || 0) + 1;
      }

      return {
        gamesPlayed: nextGamesPlayed,
        gamesWon: nextGamesWon,
        gamesLost: nextGamesLost,
        currentStreak: nextCurrentStreak,
        maxStreak: nextMaxStreak,
        guessDistribution: nextDistribution,
      };
    });
  }, []);

  const addLetter = useCallback(
    (letter) => {
      if (gameStatus !== GAME_STATUS.IN_PROGRESS) return;
      if (pastGuesses.length >= MAX_ATTEMPTS) return;

      setCurrentGuess((prev) => {
        if (prev.length >= WORD_LENGTH) return prev;
        return prev + letter.toUpperCase();
      });
    },
    [gameStatus, pastGuesses.length]
  );

  const removeLetter = useCallback(() => {
    if (gameStatus !== GAME_STATUS.IN_PROGRESS) return;

    setCurrentGuess((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
  }, [gameStatus]);

  const submitGuess = useCallback(() => {
    if (gameStatus !== GAME_STATUS.IN_PROGRESS) return;
    if (pastGuesses.length >= MAX_ATTEMPTS) return;

    const activeRowIndex = pastGuesses.length;

    if (currentGuess.length < WORD_LENGTH) {
      showToast('Not enough letters');
      triggerRowShake(activeRowIndex);
      return;
    }

    if (!isValidWord(currentGuess)) {
      showToast('Not in word list');
      triggerRowShake(activeRowIndex);
      return;
    }

    if (settings.hardMode && pastGuesses.length > 0) {
      const hardModeError = validateHardModeGuess(currentGuess, pastGuesses);
      if (hardModeError) {
        showToast(hardModeError);
        triggerRowShake(activeRowIndex);
        return;
      }
    }

    const evaluation = evaluateGuess(currentGuess, solutionWord);
    const submittedEntry = { word: currentGuess, evaluation };
    const nextGuesses = [...pastGuesses, submittedEntry];
    const nextKeyboardStatuses = mergeKeyboardStatuses(
      keyboardLetterStatuses,
      currentGuess,
      evaluation
    );

    setPastGuesses(nextGuesses);
    setCurrentGuess('');
    setKeyboardLetterStatuses(nextKeyboardStatuses);

    // Trigger staggered flip reveal animation on the submitted row.
    clearTimeout(revealTimerRef.current);
    setRevealingRowIndex(activeRowIndex);
    revealTimerRef.current = setTimeout(() => {
      setRevealingRowIndex(null);
    }, 1250);

    const isWin = currentGuess === solutionWord;
    const isLoss = !isWin && nextGuesses.length >= MAX_ATTEMPTS;

    if (isWin) {
      setGameStatus(GAME_STATUS.WON);
      recordGameOutcome(true, nextGuesses.length);

      bounceTimerRef.current = setTimeout(() => {
        setWinRowIndex(activeRowIndex);
        showToast(WIN_MESSAGES[nextGuesses.length - 1] || 'You won!', 2400);
      }, 1050);

      modalTimerRef.current = setTimeout(() => {
        setActiveModal(MODAL_TYPES.GAMEOVER);
      }, 1650);
    } else if (isLoss) {
      setGameStatus(GAME_STATUS.LOST);
      recordGameOutcome(false, nextGuesses.length);

      modalTimerRef.current = setTimeout(() => {
        showToast(`Answer: ${solutionWord}`, 2600);
        setActiveModal(MODAL_TYPES.GAMEOVER);
      }, 1250);
    }
  }, [
    gameStatus,
    pastGuesses,
    currentGuess,
    settings.hardMode,
    solutionWord,
    keyboardLetterStatuses,
    showToast,
    triggerRowShake,
    recordGameOutcome,
  ]);

  const handleVirtualKeyPress = useCallback(
    (key) => {
      if (gameStatus !== GAME_STATUS.IN_PROGRESS) return;

      if (key === 'ENTER') {
        submitGuess();
      } else if (key === 'BACKSPACE') {
        removeLetter();
      } else if (/^[A-Z]$/.test(key)) {
        addLetter(key);
      }
    },
    [gameStatus, submitGuess, removeLetter, addLetter]
  );

  // Physical keyboard event listener with clean teardown.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (event.key === 'Escape' && activeModal !== MODAL_TYPES.NONE) {
        setActiveModal(MODAL_TYPES.NONE);
        return;
      }

      // Do not accept board input while a modal is open or after game over.
      if (activeModal !== MODAL_TYPES.NONE || gameStatus !== GAME_STATUS.IN_PROGRESS) {
        return;
      }

      if (event.key === 'Enter') {
        event.preventDefault();
        submitGuess();
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        removeLetter();
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        addLetter(event.key.toUpperCase());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal, gameStatus, submitGuess, removeLetter, addLetter]);

  const startNewGame = useCallback(() => {
    clearAllTimers();
    setSolutionWord((prev) => getRandomSolution(prev));
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus(GAME_STATUS.IN_PROGRESS);
    setKeyboardLetterStatuses({});
    setActiveModal(MODAL_TYPES.NONE);
    setToastMessage('');
    setShakeRowIndex(null);
    setRevealingRowIndex(null);
    setWinRowIndex(null);
  }, [clearAllTimers]);

  const toggleSetting = useCallback(
    (settingKey) => {
      if (
        settingKey === 'hardMode' &&
        !settings.hardMode &&
        pastGuesses.length > 0 &&
        gameStatus === GAME_STATUS.IN_PROGRESS
      ) {
        showToast('Hard Mode can only be enabled at the start of a round');
        return;
      }

      setSettings((prev) => ({
        ...prev,
        [settingKey]: !prev[settingKey],
      }));
    },
    [settings.hardMode, pastGuesses.length, gameStatus, showToast]
  );

  const resetStats = useCallback(() => {
    setStats(DEFAULT_STATS);
    showToast('Statistics cleared');
  }, [showToast]);

  const openModal = useCallback((modalType) => {
    setActiveModal(modalType);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(MODAL_TYPES.NONE);
  }, []);

  return {
    solutionWord,
    currentGuess,
    pastGuesses,
    gameStatus,
    keyboardLetterStatuses,
    activeModal,
    toastMessage,
    shakeRowIndex,
    revealingRowIndex,
    winRowIndex,
    stats,
    settings,
    handleVirtualKeyPress,
    startNewGame,
    toggleSetting,
    resetStats,
    openModal,
    closeModal,
  };
}
