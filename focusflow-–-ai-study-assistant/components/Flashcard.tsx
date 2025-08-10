import React, { useState } from 'react';
import CheckIcon from './icons/CheckIcon';
import CloseIcon from './icons/CloseIcon';


interface FlashcardProps {
  question: string;
  answer: string;
}

const Flashcard: React.FC<FlashcardProps> = ({ question, answer }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = (e: React.MouseEvent) => {
    // Prevent flip if clicking on buttons
    if ((e.target as HTMLElement).closest('button')) {
      e.stopPropagation();
      return;
    }
    setIsFlipped(!isFlipped);
  };

  return (
    <div className={`flip-card h-64 w-full ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
      <div className="flip-card-inner rounded-2xl shadow-lg">
        <div className="flip-card-front p-6 flex flex-col justify-center items-center text-center bg-[var(--color-panel-bg)] border border-[var(--color-border)] rounded-2xl cursor-pointer">
          <p className="text-lg font-semibold text-[var(--color-text-primary)]">{question}</p>
          <span className="absolute bottom-4 text-xs text-[var(--color-text-secondary)]">Click to flip</span>
        </div>
        <div className="flip-card-back p-6 flex flex-col justify-between items-center text-center bg-gradient-to-br from-blue-500 to-sky-500 text-white rounded-2xl cursor-pointer">
          <p className="text-lg font-semibold">{answer}</p>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-4 rounded-full transition-colors">
                <CheckIcon className="w-5 h-5" /> I Know
            </button>
             <button className="flex items-center gap-2 bg-black/20 hover:bg-black/30 text-white font-bold py-2 px-4 rounded-full transition-colors">
                <CloseIcon className="w-5 h-5" /> Review Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
