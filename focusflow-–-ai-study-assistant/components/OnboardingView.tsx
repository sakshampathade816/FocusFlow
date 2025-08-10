


import React, { useState } from 'react';
import NoteIconV2 from './icons/NoteIconV2';
import ChatIcon from './icons/ChatIcon';
import TrackerIcon from './icons/TrackerIcon';
import ProfileIcon from './icons/ProfileIcon';
import TasksIcon from './icons/TasksIcon';

interface OnboardingViewProps {
  onComplete: (name: string, avatar: string, details: {
    classGrade: string;
    division: string;
    board: string;
    phoneNumber: string;
    email: string;
  }) => void;
}

const avatars = ['🐱', '🚀', '🥷', '🦉', '🤖', '🎓', '🧠', '✨'];

const onboardingSlides = [
    {
        icon: NoteIconV2,
        title: "Generate AI Notes Instantly",
        description: "Turn lectures, books, or messy notes into clear summaries."
    },
    {
        icon: ChatIcon,
        title: "Ask Doubts Anytime",
        description: "Your personal AI tutor is available 24/7 to solve any question."
    },
    {
        icon: TrackerIcon,
        title: "Track Study Progress",
        description: "Use the Pomodoro timer and see your study habits on a heatmap."
    },
    {
        icon: TasksIcon,
        title: "Manage Your Tasks",
        description: "Organize all your work in a powerful, Notion-like task board."
    },
    {
        icon: ProfileIcon,
        title: "Earn Badges & Upgrade Avatar",
        description: "Stay motivated by leveling up and unlocking cool achievements."
    }
];


const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
    const [step, setStep] = useState(0);
    const [name, setName] = useState('');
    const [selectedAvatar, setSelectedAvatar] = useState('🎓');
    const [classGrade, setClassGrade] = useState('');
    const [division, setDivision] = useState('');
    const [board, setBoard] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('');


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onComplete(name.trim(), selectedAvatar, {
                classGrade: classGrade.trim(),
                division: division.trim(),
                board: board.trim(),
                phoneNumber: phoneNumber.trim(),
                email: email.trim()
            });
        }
    };

    const totalSteps = onboardingSlides.length;

    const renderIcon = (IconComponent: React.ElementType) => {
        return <IconComponent className="w-12 h-12 text-[var(--purple-light)]" />;
    };

    return (
        <div className="flex items-center justify-center h-screen bg-[var(--color-bg)] animate-pop-in">
            <div className="w-full max-w-md p-8 bg-[var(--color-panel-bg)] rounded-2xl shadow-2xl border border-[var(--color-border)] max-h-[95vh] overflow-y-auto">
                
                {step < totalSteps ? (
                    <div className="text-center">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                           {renderIcon(onboardingSlides[step].icon)}
                        </div>
                        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">{onboardingSlides[step].title}</h1>
                        <p className="text-[var(--color-text-secondary)] mb-8">{onboardingSlides[step].description}</p>
                        <div className="flex items-center justify-center gap-2 mb-8">
                            {onboardingSlides.map((_, i) => (
                                <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === step ? 'bg-purple-400' : 'bg-[var(--color-border)]'}`}/>
                            ))}
                        </div>
                        <button
                            onClick={() => setStep(s => s + 1)}
                            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity"
                        >
                            Next
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 animate-pop-in">
                         <h1 className="text-3xl font-bold text-center text-[var(--color-text-primary)] mb-2">Create Your Profile</h1>
                         <p className="text-center text-[var(--color-text-secondary)] mb-6">Let's get you set up for success!</p>
                        <div>
                            <label className="block text-sm font-medium text-center text-[var(--color-text-secondary)] mb-4">Choose your avatar</label>
                            <div className="flex justify-center gap-2 flex-wrap">
                                {avatars.map(avatar => (
                                    <button
                                        type="button"
                                        key={avatar}
                                        onClick={() => setSelectedAvatar(avatar)}
                                        className={`w-14 h-14 text-3xl rounded-full flex items-center justify-center transition-all duration-200 ${selectedAvatar === avatar ? 'bg-purple-500 scale-110 ring-4 ring-purple-500/50' : 'bg-[var(--color-bg)] hover:bg-[var(--color-bg)]/50'}`}
                                    >
                                        {avatar}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">What should we call you?</label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                placeholder="e.g., Alex"
                                className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                                required
                            />
                        </div>

                         <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="classGrade" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Class/Grade</label>
                                <input
                                    type="text"
                                    id="classGrade"
                                    value={classGrade}
                                    onChange={e => setClassGrade(e.target.value)}
                                    placeholder="e.g., 10th"
                                    className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="division" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Division</label>
                                <input
                                    type="text"
                                    id="division"
                                    value={division}
                                    onChange={e => setDivision(e.target.value)}
                                    placeholder="e.g., A"
                                    className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                                    required
                                />
                            </div>
                        </div>
                        
                        <div>
                            <label htmlFor="board" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Board</label>
                            <input
                                type="text"
                                id="board"
                                value={board}
                                onChange={e => setBoard(e.target.value)}
                                placeholder="e.g., CBSE, State Board"
                                className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                                required
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Gmail</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="your.email@gmail.com"
                                className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="phoneNumber" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Phone Number</label>
                            <input
                                type="tel"
                                id="phoneNumber"
                                value={phoneNumber}
                                onChange={e => setPhoneNumber(e.target.value)}
                                placeholder="Your phone number"
                                className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/30"
                        >
                            Start Learning
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default OnboardingView;