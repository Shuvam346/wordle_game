import React from 'react';
import Header from './components/Header';
import Toast from './components/Toast';
import GameBoard from './components/GameBoard';
import Keyboard from './components/Keyboard';
import GameModal from './components/GameModal';
import HelpModal from './components/HelpModal';
import StatsModal from './components/StatsModal';
import SettingsModal from './components/SettingsModal';
import {
  useGameLogic,
  GAME_STATUS,
  MODAL_TYPES,
} from './hooks/useGameLogic';

/**
 * Root application component composing header, toast feedback,
 * 6x5 game grid, virtual keyboard, and modal dialogs.
 */
export default function App() {
  const {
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
  } = useGameLogic();

  const isGameOver = gameStatus !== GAME_STATUS.IN_PROGRESS;

  return (
    <div className="app-shell">
      <Header
        hardMode={settings.hardMode}
        onOpenHelp={() => openModal(MODAL_TYPES.HELP)}
        onOpenStats={() => openModal(MODAL_TYPES.STATS)}
        onOpenSettings={() => openModal(MODAL_TYPES.SETTINGS)}
        onRestart={startNewGame}
      />

      <main className="game-main">
        <Toast message={toastMessage} />

        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          gameStatus={gameStatus}
          shakeRowIndex={shakeRowIndex}
          revealingRowIndex={revealingRowIndex}
          winRowIndex={winRowIndex}
        />

        {isGameOver && activeModal === MODAL_TYPES.NONE && (
          <div className="game-over-banner">
            <button
              type="button"
              className="btn btn--primary btn--compact"
              onClick={startNewGame}
            >
              Play Again
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--compact"
              onClick={() => openModal(MODAL_TYPES.GAMEOVER)}
            >
              View Result
            </button>
          </div>
        )}

        <Keyboard
          letterStatuses={keyboardLetterStatuses}
          onKeyPress={handleVirtualKeyPress}
          isGameOver={isGameOver}
        />
      </main>

      {activeModal === MODAL_TYPES.HELP && <HelpModal onClose={closeModal} />}

      {activeModal === MODAL_TYPES.STATS && (
        <StatsModal
          stats={stats}
          gameStatus={gameStatus}
          lastAttemptsUsed={pastGuesses.length}
          onNewGame={startNewGame}
          onResetStats={resetStats}
          onClose={closeModal}
        />
      )}

      {activeModal === MODAL_TYPES.SETTINGS && (
        <SettingsModal
          settings={settings}
          onToggleSetting={toggleSetting}
          onClose={closeModal}
        />
      )}

      {activeModal === MODAL_TYPES.GAMEOVER && (
        <GameModal
          gameStatus={gameStatus}
          solutionWord={solutionWord}
          attemptsUsed={pastGuesses.length}
          stats={stats}
          onNewGame={startNewGame}
          onOpenStats={() => openModal(MODAL_TYPES.STATS)}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
