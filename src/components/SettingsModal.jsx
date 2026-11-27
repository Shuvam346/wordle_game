import React from 'react';
import Modal from './Modal';

/**
 * Functional settings modal supporting Hard Mode, Dark Theme, and High Contrast Mode.
 */
export default function SettingsModal({ settings, onToggleSetting, onClose }) {
  const settingItems = [
    {
      key: 'hardMode',
      title: 'Hard Mode',
      description: 'Any revealed hints must be used in subsequent guesses.',
    },
    {
      key: 'darkTheme',
      title: 'Dark Theme',
      description: 'Switch between light neutral and dark surface colors.',
    },
    {
      key: 'highContrast',
      title: 'High Contrast Mode',
      description: 'Use orange and blue colors for improved visual contrast.',
    },
  ];

  return (
    <Modal title="Settings" onClose={onClose}>
      <div className="settings-list">
        {settingItems.map((item) => {
          const isChecked = Boolean(settings[item.key]);
          return (
            <div key={item.key} className="setting-item">
              <div className="setting-item__text">
                <span className="setting-item__title">{item.title}</span>
                <span className="setting-item__desc">{item.description}</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={isChecked}
                aria-label={item.title}
                className={`toggle-switch ${isChecked ? 'toggle-switch--on' : ''}`}
                onClick={() => onToggleSetting(item.key)}
              >
                <span className="toggle-switch__thumb" />
              </button>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
