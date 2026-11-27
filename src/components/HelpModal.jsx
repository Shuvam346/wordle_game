import React from 'react';
import Modal from './Modal';

function ExampleWord({ word, highlightIndex, highlightStatus }) {
  return (
    <div className="help-example__tiles">
      {word.split('').map((letter, idx) => {
        const status = idx === highlightIndex ? highlightStatus : 'filled';
        return (
          <div key={idx} className={`tile tile--mini ${status}`}>
            {letter}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Modal explaining Wordle rules and color feedback with visual tile examples.
 */
export default function HelpModal({ onClose }) {
  return (
    <Modal title="How To Play" onClose={onClose}>
      <div className="help-content">
        <p className="help-intro">
          Guess the secret <strong>5-letter word</strong> in <strong>6 tries</strong>.
        </p>

        <ul className="help-rules">
          <li>Each guess must be a valid 5-letter English word.</li>
          <li>Press <strong>Enter</strong> to submit your guess.</li>
          <li>
            The color of the tiles will change to show how close your guess was to the word.
          </li>
        </ul>

        <div className="help-examples">
          <h3 className="help-section-title">Examples</h3>

          <div className="help-example">
            <ExampleWord word="WEARY" highlightIndex={0} highlightStatus="correct" />
            <p className="help-example__caption">
              <strong>W</strong> is in the word and in the correct spot.
            </p>
          </div>

          <div className="help-example">
            <ExampleWord word="PILLS" highlightIndex={1} highlightStatus="present" />
            <p className="help-example__caption">
              <strong>I</strong> is in the word but in the wrong spot.
            </p>
          </div>

          <div className="help-example">
            <ExampleWord word="VAGUE" highlightIndex={3} highlightStatus="absent" />
            <p className="help-example__caption">
              <strong>U</strong> is not in the word in any spot.
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
}
