
import React, { useState } from 'react';
import { StudyTask, Subject } from '../types';
import CloseIcon from './icons/CloseIcon';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: Omit<StudyTask, 'id' | 'status'>) => void;
  subjects: Subject[];
}

const AddTaskModal: React.FC<AddTaskModalProps> = ({ isOpen, onClose, onAddTask, subjects }) => {
    const today = new Date().toISOString().split('T')[0];

    const [title, setTitle] = useState('');
    const [subjectId, setSubjectId] = useState(subjects[0]?.id || '');
    const [dueDate, setDueDate] = useState(today);
    const [taskType, setTaskType] = useState<'reading' | 'practice' | 'quiz' | 'exam'>('practice');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !subjectId) return;
        onAddTask({ title, subjectId, dueDate, taskType });
        // Reset form for next time
        setTitle('');
        setSubjectId(subjects[0]?.id || '');
        setDueDate(today);
        setTaskType('practice');
    };

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop-in" onClick={onClose}>
            <div 
                className="bg-[var(--color-panel-bg)] border border-[var(--color-border)] rounded-2xl w-full max-w-md flex flex-col shadow-2xl"
                onClick={e => e.stopPropagation()}
            >
                <header className="p-5 flex justify-between items-center border-b border-[var(--color-border)]">
                    <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Add New Task</h2>
                    <button onClick={onClose} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                        <CloseIcon className="w-7 h-7" />
                    </button>
                </header>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Task Title</label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            placeholder="e.g., Read Chapter 3 of History"
                            className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Subject</label>
                            <select
                                id="subject"
                                value={subjectId}
                                onChange={e => setSubjectId(e.target.value)}
                                className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                            >
                                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="dueDate" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Due Date</label>
                            <input
                                type="date"
                                id="dueDate"
                                value={dueDate}
                                onChange={e => setDueDate(e.target.value)}
                                className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="taskType" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Task Type</label>
                        <select
                            id="taskType"
                            value={taskType}
                            onChange={e => setTaskType(e.target.value as any)}
                            className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                        >
                            <option value="reading">Reading</option>
                            <option value="practice">Practice</option>
                            <option value="quiz">Quiz</option>
                            <option value="exam">Exam</option>
                        </select>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
                            disabled={!title.trim()}
                        >
                            Add Task
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTaskModal;
