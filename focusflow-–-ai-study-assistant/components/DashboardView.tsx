


import React from 'react';
import { UserProfile, AppView, StudyTask } from '../types';
import { calculateLevelInfo } from './XPDisplay';
import { QUOTES } from '../data/quotes';
import NoteIconV2 from './icons/NoteIconV2';
import FlashcardIcon from './icons/FlashcardIcon';
import ChatIcon from './icons/ChatIcon';
import QuizIcon from './icons/QuizIcon';
import CheckIcon from './icons/CheckIcon';
import PlusIcon from './icons/PlusIcon';
import TrackerIcon from './icons/TrackerIcon';

interface DashboardViewProps {
  user: UserProfile;
  onNavigate: (view: AppView) => void;
  tasks: StudyTask[];
  onToggleTask: (taskId: string) => void;
  onOpenAddTaskModal: () => void;
}

const getUpgradedAvatar = (baseAvatar: string, level: number) => {
    if (level >= 10) return `🌟${baseAvatar}🌟`;
    if (level >= 5) return `⭐${baseAvatar}⭐`;
    return baseAvatar;
};

const StatCard: React.FC<{ value: string | number, label: string, color: string }> = ({ value, label, color }) => (
    <div className={`flex-1 p-4 bg-[var(--${color}-panel)] rounded-xl flex flex-col items-center justify-center text-center`}>
        <p className={`text-2xl font-bold text-[var(--${color}-light)]`}>{value}</p>
        <p className="text-xs font-medium text-[var(--color-text-secondary)]">{label}</p>
    </div>
);

const ActionCard: React.FC<{icon: React.ReactNode, title: string, onClick: () => void, color: string}> = ({ icon, title, onClick, color }) => (
    <button onClick={onClick} className={`p-4 w-full rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all duration-300 bg-[var(--${color}-panel)] border-[var(--${color}-border)] hover:-translate-y-1 cursor-pointer shadow-lg hover:shadow-[var(--${color}-light)]/20 active-press-scale`}>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white text-2xl bg-gradient-to-br from-[var(--${color}-from)] to-[var(--${color}-to)]`}>
            {icon}
        </div>
        <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{title}</h3>
    </button>
);

const DashboardView: React.FC<DashboardViewProps> = ({ user, onNavigate, tasks, onToggleTask, onOpenAddTaskModal }) => {
    const levelInfo = calculateLevelInfo(user.xp);
    const upgradedAvatar = getUpgradedAvatar(user.avatar, levelInfo.level);
    const quote = React.useMemo(() => QUOTES[new Date().getDate() % QUOTES.length], []);

    return (
    <div className="animate-pop-in p-4 max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
            <div className="flex flex-col">
                <p className="text-md text-[var(--color-text-secondary)]">Welcome back,</p>
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">{user.name}</h1>
            </div>
             <button onClick={() => onNavigate('profile')} className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-3xl shadow-lg transition-transform hover:scale-105">
                {upgradedAvatar}
            </button>
        </header>

        {/* Stats Section */}
        <div className="flex gap-3 mb-8">
            <StatCard value={levelInfo.level} label="Your Level" color="purple" />
            <StatCard value={user.xp} label="Total XP" color="blue" />
            <StatCard value={`${user.streak} Days`} label="Streak" color="pink" />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
             <ActionCard icon={<NoteIconV2 className="w-7 h-7" />} title="Gen. Notes" onClick={() => onNavigate('notes')} color="purple" />
             <ActionCard icon={<FlashcardIcon className="w-7 h-7" />} title="Flashcards" onClick={() => onNavigate('flashcards')} color="blue" />
             <ActionCard icon={<QuizIcon className="w-7 h-7" />} title="Quiz Me" onClick={() => onNavigate('quiz')} color="green" />
             <ActionCard icon={<ChatIcon className="w-7 h-7" />} title="Ask Doubt" onClick={() => onNavigate('chat')} color="pink" />
             <ActionCard icon={<TrackerIcon className="w-7 h-7" />} title="Tracker" onClick={() => onNavigate('tracker')} color="purple" />
        </div>
        
        {/* Today's Tasks */}
        <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold text-[var(--color-text-primary)]">🎯 Today's Tasks</h2>
                <button
                    onClick={onOpenAddTaskModal}
                    className="flex items-center gap-1.5 p-2 rounded-lg text-sm font-semibold text-[var(--purple-light)] hover:bg-[var(--purple-panel)] transition-colors active-press-scale"
                >
                    <PlusIcon className="w-5 h-5"/>
                    <span>Add Task</span>
                </button>
            </div>
            <div className="space-y-2">
                {tasks.length > 0 ? tasks.map((task) => {
                    const isCompleted = task.status === 'completed';
                    return (
                        <div key={task.id} className="p-3 bg-[var(--color-panel-bg)] rounded-xl flex items-center gap-3 border border-[var(--color-border)]">
                            <button
                                onClick={() => onToggleTask(task.id)}
                                aria-label={isCompleted ? 'Mark task as not complete' : 'Mark task as complete'}
                                className={`w-6 h-6 rounded-md flex items-center justify-center border-2 shrink-0 transition-all duration-200 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--color-panel-bg)] focus:ring-green-500 ${
                                    isCompleted 
                                    ? 'bg-green-500 border-green-500' 
                                    : 'border-gray-500 hover:border-green-400 hover:scale-110'
                                }`}
                            >
                                {isCompleted && <CheckIcon className="w-4 h-4 text-white" />}
                            </button>
                            <p className={`flex-1 text-sm font-medium transition-colors ${isCompleted ? 'line-through text-[var(--color-text-secondary)]' : 'text-[var(--color-text-primary)]'}`}>{task.title}</p>
                        </div>
                    );
                }) : (
                     <div className="text-center py-8 px-4 bg-[var(--color-panel-bg)] rounded-xl border border-[var(--color-border)]">
                        <p className="text-lg font-semibold text-[var(--color-text-primary)]">No tasks for today!</p>
                        <p className="text-sm text-[var(--color-text-secondary)] mt-1">Click 'Add Task' to get started.</p>
                    </div>
                )}
            </div>
        </div>

        {/* Motivational Quote */}
        <div>
             <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-3">✨ Daily Motivation</h2>
             <div className="p-5 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl border border-[var(--color-border)]">
                <p className="text-md font-medium text-[var(--color-text-primary)]">"{quote.text}"</p>
                <p className="text-right text-sm text-[var(--color-text-secondary)] mt-2">- {quote.author}</p>
             </div>
        </div>

    </div>
  );
};

export default DashboardView;