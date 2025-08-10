import React, { useState } from 'react';
import { UserProfile, Flashcard as FlashcardType } from '../types';
import Flashcard from './Flashcard';
import MagicWandIcon from './icons/MagicWandIcon';
import LoadingIcon from './icons/LoadingIcon';

interface FlashcardViewProps {
  user: UserProfile;
  flashcards: FlashcardType[];
  onGenerate: (text: string) => void;
  isLoading: boolean;
  error: string | null;
}

const FlashcardView: React.FC<FlashcardViewProps> = ({ flashcards, onGenerate, isLoading, error }) => {
    const [text, setText] = useState('');

    const handleGenerate = () => {
        if (text.trim() && !isLoading) {
            onGenerate(text);
        }
    };

    return (
        <div className="p-4 max-w-4xl mx-auto animate-pop-in">
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4 px-2">Flashcard Generator ✨</h1>
            <div className="p-4 bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)]">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste your notes or a block of text here..."
                    className="w-full h-40 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-3 text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                    disabled={isLoading}
                />
                <button
                    onClick={handleGenerate}
                    disabled={isLoading || !text.trim()}
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-sky-500 text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
                >
                    {isLoading ? <LoadingIcon /> : <><MagicWandIcon className="w-5 h-5"/> Create Flashcards (+5 XP)</>}
                </button>
            </div>
            
            {error && <p className="text-center text-red-400 mt-4">{error}</p>}
            
            {flashcards.length > 0 && !isLoading && (
                 <div className="mt-8">
                    <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4 px-2">Your Flashcards</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {flashcards.map((card, index) => (
                            <div key={index} className="animate-card-slide-in" style={{ animationDelay: `${index * 100}ms`}}>
                                <Flashcard {...card} />
                            </div>
                        ))}
                     </div>
                 </div>
            )}
        </div>
    );
};

export default FlashcardView;