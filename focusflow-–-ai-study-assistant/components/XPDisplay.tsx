import React from 'react';
import XPIcon from './icons/XPIcon';

interface XPDisplayProps {
  xp: number;
  streak: number;
}

export const calculateLevelInfo = (totalXp: number) => {
    let level = 1;
    let xpForNext = 100;
    let requiredForLevel = 0;
    let cumulativeXp = 0;

    while (totalXp >= cumulativeXp + xpForNext) {
        cumulativeXp += xpForNext;
        level++;
        xpForNext += 20; // Increase XP needed for next level by 20 each time
    }

    const xpInCurrentLevel = totalXp - cumulativeXp;
    return { level, xpInCurrentLevel, xpForNextLevel: xpForNext };
};


const XPDisplay: React.FC<XPDisplayProps> = ({ xp, streak }) => {
  const { level, xpInCurrentLevel, xpForNextLevel } = calculateLevelInfo(xp);
  const progress = (xpInCurrentLevel / xpForNextLevel) * 100;

  return (
    <div className="p-4 bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)]">
      <div className="flex items-center justify-between mb-2">
        <span className="font-bold text-sm text-[var(--color-text-primary)]">Level {level}</span>
        <div className="flex items-center gap-3">
            <span className="font-bold text-sm text-orange-400 flex items-center gap-1">
                🔥 {streak} Day Streak
            </span>
            <span className="font-bold text-sm text-yellow-400 flex items-center gap-1">
                <XPIcon className="w-4 h-4"/>
                {xp.toLocaleString()} XP
            </span>
        </div>
      </div>
      <div className="w-full bg-black/20 rounded-full h-2.5">
        <div 
          className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
       <div className="text-right text-xs text-[var(--color-text-secondary)] mt-1">{xpInCurrentLevel.toLocaleString()} / {xpForNextLevel.toLocaleString()} XP</div>
    </div>
  );
};

export default XPDisplay;