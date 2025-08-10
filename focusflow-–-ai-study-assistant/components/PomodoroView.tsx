import React, { useState, useEffect, useMemo } from 'react';
import TimerIcon from './icons/TimerIcon';

interface PomodoroViewProps {
  onSessionComplete: (durationMinutes: number) => void;
}

const SESSION_DURATION = 25 * 60; // 25 minutes in seconds

const PomodoroView: React.FC<PomodoroViewProps> = ({ onSessionComplete }) => {
  const [timeLeft, setTimeLeft] = useState(SESSION_DURATION);
  const [isActive, setIsActive] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive && !sessionCompleted) {
      alert("Great job! You've completed a focus session. +10 XP earned!");
      onSessionComplete(25);
      setSessionCompleted(true); 
      setIsActive(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, onSessionComplete, sessionCompleted]);

  const toggleTimer = () => {
    if (sessionCompleted) resetTimer();
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(SESSION_DURATION);
    setSessionCompleted(false);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const progress = useMemo(() => (SESSION_DURATION - timeLeft) / SESSION_DURATION * 100, [timeLeft]);
  
  const PlayIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>;
  const PauseIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>;
  const ResetIcon: React.FC<{className?: string}> = ({className}) => <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg>;


  return (
    <div className="p-4 max-w-sm mx-auto flex flex-col items-center justify-center text-center animate-pop-in">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-8">Pomodoro Timer 🍅</h1>
        
        <div className="relative w-64 h-64 flex items-center justify-center">
             <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" strokeWidth="12" className="stroke-current text-[var(--color-panel-bg)]" fill="transparent" />
                <circle
                    cx="60"
                    cy="60"
                    r="54"
                    strokeWidth="12"
                    className="stroke-current text-pink-500"
                    fill="transparent"
                    strokeDasharray="339.292"
                    strokeDashoffset={339.292 - (progress / 100) * 339.292}
                    style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
            </svg>
            <div className="z-10">
                <TimerIcon className="w-10 h-10 text-[var(--color-text-secondary)] mb-2 mx-auto" />
                <p className="text-6xl font-bold text-[var(--color-text-primary)] tracking-tighter">
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </p>
                <p className="text-[var(--color-text-secondary)]">Time to Focus!</p>
            </div>
        </div>

        <div className="flex gap-4 mt-10">
            <button onClick={resetTimer} className="p-4 rounded-full bg-[var(--color-panel-bg)] hover:bg-opacity-70 transition-colors">
                <ResetIcon className="w-6 h-6 text-[var(--color-text-secondary)]" />
            </button>
            <button onClick={toggleTimer} className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-red-500 text-white shadow-lg shadow-pink-500/30 flex items-center justify-center">
                {isActive ? <PauseIcon className="w-8 h-8"/> : <PlayIcon className="w-8 h-8"/>}
            </button>
        </div>
        <p className="text-sm text-[var(--color-text-secondary)] mt-6">Complete a session to earn +10 XP!</p>
    </div>
  );
};

export default PomodoroView;