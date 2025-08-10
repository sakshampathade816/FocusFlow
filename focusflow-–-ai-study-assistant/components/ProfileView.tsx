

import React from 'react';
import { UserProfile } from '../types';
import { calculateLevelInfo } from './XPDisplay';
import SettingsIcon from './icons/SettingsIcon';
import XPIcon from './icons/XPIcon';

interface ProfileViewProps {
  user: UserProfile;
  onSettingsClick: () => void;
}

const getUpgradedAvatar = (baseAvatar: string, level: number) => {
    if (level >= 10) return `🌟${baseAvatar}🌟`;
    if (level >= 5) return `⭐${baseAvatar}⭐`;
    return baseAvatar;
};

const BadgeDisplay: React.FC<{ badges: string[], allBadges: {icon: string, name: string, description: string}[] }> = ({ badges, allBadges }) => (
    <div className="p-5 bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)]">
        <h3 className="font-bold text-lg text-[var(--color-text-primary)] mb-4">🏆 Achievements</h3>
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
            {allBadges.map(badge => {
                 const isUnlocked = badges.includes(`${badge.icon} ${badge.name}`);
                 return (
                    <div key={badge.name} className="badge-container relative flex flex-col items-center gap-2">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-4xl transition-all duration-300 ${isUnlocked ? 'bg-yellow-400/20 saturate-100' : 'bg-[var(--color-bg)] saturate-0 opacity-50'}`}>
                            {badge.icon}
                        </div>
                        <div className="badge-tooltip absolute bottom-full mb-2 w-max max-w-xs bg-black/80 text-white text-xs rounded py-1.5 px-3 pointer-events-none left-1/2 -translate-x-1/2 text-center">
                            <p className="font-bold">{badge.name}</p>
                            <p>{badge.description}</p>
                        </div>
                    </div>
                )
            })}
        </div>
    </div>
);


const ProfileView: React.FC<ProfileViewProps> = ({ user, onSettingsClick }) => {
    const levelInfo = calculateLevelInfo(user.xp);
    const progress = (levelInfo.xpInCurrentLevel / levelInfo.xpForNextLevel) * 100;
    const upgradedAvatar = getUpgradedAvatar(user.avatar, levelInfo.level);

    const ALL_BADGES = [
        { icon: '🚀', name: '100 XP Achieved', description: 'Earn 100 XP points.' },
        { icon: '🥇', name: 'First Quiz Completed', description: 'Complete your first quiz.' },
        { icon: '🔥', name: '3-Day Streak', description: 'Maintain a study streak for 3 days.' },
        { icon: '⏰', name: 'Completed 5 Study Sessions', description: 'Finish 5 Pomodoro sessions.' },
        { icon: '💬', name: 'Asked 10 Questions', description: 'Ask 10 questions to the AI Assistant.' },
    ];

    return (
    <div className="p-4 max-w-4xl mx-auto animate-pop-in">
        <header className="flex justify-between items-center mb-6 px-2">
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">My Profile</h1>
            <div className="flex items-center gap-3">
                <button 
                  onClick={onSettingsClick}
                  className="p-2.5 rounded-full bg-[var(--color-panel-bg)] border border-[var(--color-border)] transition-colors hover:bg-opacity-70"
                  aria-label="Settings"
                >
                    <SettingsIcon className="w-6 h-6 text-[var(--color-text-secondary)]" />
                </button>
            </div>
        </header>

        <div className="flex flex-col items-center text-center">
            <div className="relative w-32 h-32 mb-4">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-6xl shadow-lg animate-pop-in">
                    {upgradedAvatar}
                </div>
                 <div className="absolute -bottom-1 -right-1 px-3 py-1 bg-yellow-400 text-black rounded-full text-sm font-bold shadow-md">
                    Level {levelInfo.level}
                </div>
            </div>
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">{user.name}</h2>
            <p className="text-orange-400 font-semibold mt-1">🔥 {user.streak} Day Streak</p>
        </div>

        <div className="my-8 p-5 bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)]">
             <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-[var(--color-text-primary)]">Level Progress</span>
                 <span className="font-bold text-sm text-yellow-400 flex items-center gap-1">
                    <XPIcon className="w-4 h-4"/>
                    {user.xp.toLocaleString()} XP
                </span>
            </div>
            <div className="w-full bg-black/20 rounded-full h-2.5">
                <div 
                className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${progress}%` }}
                ></div>
            </div>
            <div className="text-right text-xs text-[var(--color-text-secondary)] mt-1">{levelInfo.xpInCurrentLevel.toLocaleString()} / {levelInfo.xpForNextLevel.toLocaleString()} XP to Level {levelInfo.level + 1}</div>
        </div>

        <BadgeDisplay badges={user.badges} allBadges={ALL_BADGES} />

    </div>
  );
};

export default ProfileView;