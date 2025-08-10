import React from 'react';
import { UserProfile } from '../types';
import PomodoroView from './PomodoroView';

interface TrackerViewProps {
  user: UserProfile;
  onSessionComplete: (durationMinutes: number) => void;
}

const Heatmap: React.FC<{ data: { [date: string]: number } }> = ({ data }) => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 365);
    
    const days = [];
    let currentDate = new Date(startDate);
    while(currentDate <= endDate) {
        days.push(new Date(currentDate));
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    const getColorClass = (count: number) => {
        if (count > 90) return 'bg-[var(--color-heatmap-4)]';
        if (count > 60) return 'bg-[var(--color-heatmap-3)]';
        if (count > 30) return 'bg-[var(--color-heatmap-2)]';
        if (count > 0) return 'bg-[var(--color-heatmap-1)]';
        return 'bg-[var(--color-heatmap-0)]';
    }

    return (
        <div className="p-5 bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)]">
             <h3 className="font-bold text-lg text-[var(--color-text-primary)] mb-4">Study Heatmap</h3>
             <div className="heatmap-grid overflow-x-auto pb-2">
                {days.map(day => {
                    const dateString = day.toISOString().split('T')[0];
                    const count = data[dateString] || 0;
                    return <div key={dateString} className={`heatmap-cell ${getColorClass(count)}`} title={`${count} minutes on ${dateString}`}/>
                })}
             </div>
        </div>
    );
};

const WeeklyChart: React.FC<{ data: { [date: string]: number } }> = ({ data }) => {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const weeklyData = daysOfWeek.map((_, i) => {
        const day = new Date(today);
        day.setDate(today.getDate() - (today.getDay() - i));
        const dateString = day.toISOString().split('T')[0];
        return data[dateString] || 0;
    });
    
    const maxMinutes = Math.max(...weeklyData, 60); // Ensure a minimum height

    return (
        <div className="p-5 bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)]">
             <h3 className="font-bold text-lg text-[var(--color-text-primary)] mb-4">This Week's Activity</h3>
             <div className="flex justify-between items-end h-40 gap-3">
                {weeklyData.map((minutes, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full h-full flex items-end justify-center">
                            <div 
                                className="bar-chart-bar w-3/4 bg-gradient-to-t from-blue-500 to-sky-400 rounded-t-md"
                                style={{ height: `${(minutes / maxMinutes) * 100}%` }}
                                title={`${minutes} minutes`}
                             />
                        </div>
                        <p className="text-xs text-[var(--color-text-secondary)]">{daysOfWeek[i]}</p>
                    </div>
                ))}
             </div>
        </div>
    );
};


const TrackerView: React.FC<TrackerViewProps> = ({ user, onSessionComplete }) => {
  return (
    <div className="p-4 max-w-4xl mx-auto animate-pop-in space-y-8">
        <div>
            <PomodoroView onSessionComplete={onSessionComplete} />
        </div>
        <div>
            <WeeklyChart data={user.studyStats} />
        </div>
        <div>
            <Heatmap data={user.studyStats} />
        </div>
    </div>
  );
};

export default TrackerView;