


import React from 'react';
import HomeIcon from './icons/HomeIcon';
import NoteIconV2 from './icons/NoteIconV2';
import UsersIcon from './icons/UsersIcon';
import ChatIcon from './icons/ChatIcon';
import { AppView } from '../types';
import TasksIcon from './icons/TasksIcon';

interface BottomNavBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

const navItems: { id: AppView; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Home', icon: HomeIcon },
  { id: 'notes', label: 'Notes', icon: NoteIconV2 },
  { id: 'tasks', label: 'Tasks', icon: TasksIcon },
  { id: 'friends', label: 'Friends', icon: UsersIcon },
  { id: 'chat', label: 'AI Chat', icon: ChatIcon },
];

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeView, onNavigate }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-[var(--color-panel-bg)]/80 backdrop-blur-lg z-20 border-t border-[var(--color-border)]">
      <nav className="max-w-md mx-auto h-full flex justify-around items-center px-2">
        {navItems.map(item => {
          const isActive = activeView === item.id;
          const activeColor = "text-purple-400";
          const inactiveColor = "text-[var(--color-text-secondary)] hover:text-purple-400";
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-1 w-20 transition-colors duration-200 ${
                isActive ? activeColor : inactiveColor
              }`}
            >
              <div className="relative w-7 h-7">
                <item.icon className="w-7 h-7" />
              </div>
              <span className={`text-[10px] transition-all duration-200 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default BottomNavBar;