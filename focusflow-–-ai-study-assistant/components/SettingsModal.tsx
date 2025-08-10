
import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import CloseIcon from './icons/CloseIcon';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetProgress: () => void;
  onLogout: () => void;
  onSyncWithGoogle: () => void;
  isSyncedWithGoogle: boolean;
}

const ToggleSwitch: React.FC<{ checked: boolean; onChange: (checked: boolean) => void }> = ({ checked, onChange }) => (
    <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex items-center h-8 w-14 rounded-full transition-colors duration-300 focus:outline-none ${
            checked ? 'bg-green-500' : 'bg-gray-700'
        }`}
    >
        <span
            className={`inline-block w-6 h-6 transform bg-white rounded-full transition-transform duration-300 ${
                checked ? 'translate-x-7' : 'translate-x-1'
            }`}
        />
    </button>
);


const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onResetProgress, onLogout, onSyncWithGoogle, isSyncedWithGoogle }) => {
    const { theme, toggleTheme } = useTheme();
    const [notifications, setNotifications] = useState({ daily: true, weakAreas: true });

    if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop-in" onClick={onClose}>
      <div 
        className="bg-[var(--color-panel-bg)] border border-[var(--color-border)] rounded-2xl w-full max-w-md flex flex-col shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-5 flex justify-between items-center border-b border-[var(--color-border)]">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Settings</h2>
          <button onClick={onClose} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
            <CloseIcon className="w-7 h-7" />
          </button>
        </header>

        <div className="p-6 space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">Appearance</h3>
                <div className="flex items-center justify-between p-4 bg-[var(--color-bg)] rounded-xl border border-[var(--color-border)]">
                    <span className="font-semibold text-[var(--color-text-primary)]">
                        {theme === 'light' ? '☀️ Light Mode' : '🌙 Dark Mode'}
                    </span>
                    <ToggleSwitch checked={theme === 'dark'} onChange={(isDark) => toggleTheme()} />
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">Notifications</h3>
                <div className="space-y-3">
                     <div className="flex items-center justify-between p-4 bg-[var(--color-bg)] rounded-xl border border-[var(--color-border)]">
                        <span className="font-semibold text-[var(--color-text-primary)]">Daily Reminders</span>
                        <ToggleSwitch checked={notifications.daily} onChange={(checked) => setNotifications(p => ({...p, daily: checked}))} />
                    </div>
                     <div className="flex items-center justify-between p-4 bg-[var(--color-bg)] rounded-xl border border-[var(--color-border)]">
                        <span className="font-semibold text-[var(--color-text-primary)]">Weak Area Alerts</span>
                        <ToggleSwitch checked={notifications.weakAreas} onChange={(checked) => setNotifications(p => ({...p, weakAreas: checked}))} />
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">Account</h3>
                 {isSyncedWithGoogle ? (
                     <button disabled className="w-full flex items-center justify-center gap-2 p-4 bg-green-900/50 text-green-300 rounded-xl border border-green-500/50 font-semibold">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Synced with Google Account
                    </button>
                 ) : (
                    <button onClick={onSyncWithGoogle} className="w-full text-center p-4 bg-[var(--color-bg)] rounded-xl border border-[var(--color-border)] font-semibold text-[var(--color-text-primary)] hover:bg-opacity-70 transition-colors">
                        Sync with Google Account
                    </button>
                 )}
                 <button onClick={onLogout} className="w-full text-center mt-3 p-4 bg-gray-700/50 text-gray-300 rounded-xl border border-gray-500/50 font-semibold hover:bg-gray-700/80 transition-colors">
                    Log Out
                 </button>
                 <button onClick={onResetProgress} className="w-full text-center mt-3 p-4 bg-red-900/50 text-red-300 rounded-xl border border-red-500/50 font-semibold hover:bg-red-900/80 transition-colors">
                    Reset All Progress
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
