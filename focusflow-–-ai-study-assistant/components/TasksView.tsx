
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { StudyTask, Subject, StudyTaskStatus } from '../types';
import PlusIcon from './icons/PlusIcon';
import DeleteIcon from './icons/DeleteIcon';
import CheckIcon from './icons/CheckIcon';
import DotsVerticalIcon from './icons/DotsVerticalIcon';

type SortKey = 'title' | 'dueDate' | 'subjectId';
type SortDirection = 'asc' | 'desc';

const useClickOutside = (ref: React.RefObject<HTMLElement>, handler: () => void) => {
    useEffect(() => {
        const listener = (event: MouseEvent | TouchEvent) => {
            if (!ref.current || ref.current.contains(event.target as Node)) {
                return;
            }
            handler();
        };
        document.addEventListener('mousedown', listener);
        document.addEventListener('touchstart', listener);
        return () => {
            document.removeEventListener('mousedown', listener);
            document.removeEventListener('touchstart', listener);
        };
    }, [ref, handler]);
};

const ActionMenu: React.FC<{ onDelete: () => void }> = ({ onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    useClickOutside(menuRef, () => setIsOpen(false));

    return (
        <div className="relative" ref={menuRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-md hover:bg-[var(--color-bg-offset)] text-[var(--color-text-secondary)]">
                <DotsVerticalIcon className="w-5 h-5" />
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-[var(--color-panel-bg)] border border-[var(--color-border)] rounded-lg shadow-xl z-10 animate-pop-in">
                    <button onClick={onDelete} className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-[var(--color-bg-offset)] rounded-lg">
                        <DeleteIcon className="w-4 h-4" />
                        <span>Delete Task</span>
                    </button>
                </div>
            )}
        </div>
    );
};

interface TasksViewProps {
    tasks: StudyTask[];
    subjects: Subject[];
    onUpdateTask: (taskId: string, updates: Partial<Omit<StudyTask, 'id'>>) => void;
    onDeleteTask: (taskId: string) => void;
    onOpenAddTaskModal: () => void;
}

const TasksView: React.FC<TasksViewProps> = ({ tasks, subjects, onUpdateTask, onDeleteTask, onOpenAddTaskModal }) => {
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
    const [sort, setSort] = useState<{ key: SortKey; direction: SortDirection }>({ key: 'dueDate', direction: 'asc' });

    const subjectMap = useMemo(() => new Map(subjects.map(s => [s.id, s])), [subjects]);

    const sortedAndFilteredTasks = useMemo(() => {
        const filtered = tasks.filter(task => {
            if (filter === 'all') return true;
            return task.status === filter;
        });

        return [...filtered].sort((a, b) => {
            const valA = a[sort.key];
            const valB = b[sort.key];

            let comparison = 0;
            if (valA > valB) {
                comparison = 1;
            } else if (valA < valB) {
                comparison = -1;
            }
            return sort.direction === 'desc' ? comparison * -1 : comparison;
        });
    }, [tasks, filter, sort]);

    const handleSort = (key: SortKey) => {
        if (sort.key === key) {
            setSort({ key, direction: sort.direction === 'asc' ? 'desc' : 'asc' });
        } else {
            setSort({ key, direction: 'asc' });
        }
    };

    const renderSortArrow = (key: SortKey) => {
        if (sort.key !== key) return null;
        return sort.direction === 'asc' ? '▲' : '▼';
    };

    return (
        <div className="p-4 max-w-6xl mx-auto animate-pop-in">
            <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Task Board</h1>
                <div className="flex items-center gap-2">
                    <div className="flex-1">
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value as any)}
                            className="w-full bg-[var(--color-panel-bg)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                        >
                            <option value="all">All Tasks</option>
                            <option value="active">Active</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                    <button onClick={onOpenAddTaskModal} className="flex items-center gap-2 p-2.5 rounded-lg bg-purple-500 text-white font-bold hover:opacity-90 transition-opacity active-press-scale">
                        <PlusIcon className="w-5 h-5" />
                        <span className="hidden sm:inline">New Task</span>
                    </button>
                </div>
            </header>

            <div className="bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)] overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-[auto_1fr_120px_140px_120px_auto] gap-4 p-4 border-b border-[var(--color-border)] text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">
                    <div className="w-6"></div>
                    <button onClick={() => handleSort('title')} className="text-left">Task {renderSortArrow('title')}</button>
                    <button onClick={() => handleSort('subjectId')}>Subject {renderSortArrow('subjectId')}</button>
                    <button onClick={() => handleSort('dueDate')}>Due Date {renderSortArrow('dueDate')}</button>
                    <div>Type</div>
                    <div className="w-10"></div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-[var(--color-border)]">
                    {sortedAndFilteredTasks.length > 0 ? sortedAndFilteredTasks.map(task => (
                        <div key={task.id} className="grid grid-cols-[auto_1fr_120px_140px_120px_auto] items-center gap-4 p-4 text-sm hover:bg-[var(--color-bg-offset)] transition-colors">
                            {/* Status */}
                            <button
                                onClick={() => onUpdateTask(task.id, { status: task.status === 'completed' ? 'active' : 'completed' })}
                                className={`w-6 h-6 rounded-md flex items-center justify-center border-2 shrink-0 transition-all ${task.status === 'completed' ? 'bg-green-500 border-green-500' : 'border-gray-500'}`}
                            >
                                {task.status === 'completed' && <CheckIcon className="w-4 h-4 text-white" />}
                            </button>
                            
                            {/* Title */}
                            <p className={`font-medium ${task.status === 'completed' ? 'line-through text-[var(--color-text-secondary)]' : 'text-[var(--color-text-primary)]'}`}>{task.title}</p>
                            
                            {/* Subject */}
                            <select value={task.subjectId} onChange={(e) => onUpdateTask(task.id, { subjectId: e.target.value })} className="bg-transparent border-none focus:ring-0 text-[var(--color-text-secondary)] p-0 m-0">
                                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>

                            {/* Due Date */}
                            <input type="date" value={task.dueDate} onChange={(e) => onUpdateTask(task.id, { dueDate: e.target.value })} className="bg-transparent border-none focus:ring-0 text-[var(--color-text-secondary)] p-0 m-0" />
                            
                            {/* Type */}
                            <select value={task.taskType} onChange={(e) => onUpdateTask(task.id, { taskType: e.target.value as any })} className="bg-transparent border-none focus:ring-0 text-[var(--color-text-secondary)] p-0 m-0">
                                <option value="reading">Reading</option>
                                <option value="practice">Practice</option>
                                <option value="quiz">Quiz</option>
                                <option value="exam">Exam</option>
                            </select>

                            {/* Actions */}
                            <ActionMenu onDelete={() => onDeleteTask(task.id)} />
                        </div>
                    )) : (
                        <div className="p-8 text-center text-[var(--color-text-secondary)]">
                            <p className="font-semibold">No tasks found.</p>
                            <p>Try changing your filters or adding a new task!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TasksView;
