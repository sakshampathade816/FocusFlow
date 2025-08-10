import React, { useState, useEffect } from 'react';
import { UserProfile, QuizQuestion } from '../types';
import MagicWandIcon from './icons/MagicWandIcon';
import LoadingIcon from './icons/LoadingIcon';

interface QuizViewProps {
  user: UserProfile;
  questions: QuizQuestion[];
  onGenerate: (text: string) => void;
  onQuizComplete: () => void;
  isLoading: boolean;
  error: string | null;
}

const QuizView: React.FC<QuizViewProps> = ({ questions, onGenerate, onQuizComplete, isLoading, error }) => {
    const [text, setText] = useState('');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [isAnswered, setIsAnswered] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [quizText, setQuizText] = useState('');
    const [animationClass, setAnimationClass] = useState('');


    // Reset state when new questions are generated
    useEffect(() => {
        if (questions.length > 0) {
            setCurrentQuestionIndex(0);
            setSelectedAnswer(null);
            setScore(0);
            setIsAnswered(false);
            setShowResults(false);
        }
    }, [questions]);

    const handleGenerate = () => {
        if (text.trim() && !isLoading) {
            setQuizText(text); // Save the text used for this quiz
            onGenerate(text);
        }
    };
    
    const handleAnswerSelect = (option: string) => {
        if (isAnswered) return;
        setSelectedAnswer(option);
        setIsAnswered(true);
        if(option === questions[currentQuestionIndex].answer){
            setScore(prev => prev + 1);
            setAnimationClass('animate-tada');
        } else {
            setAnimationClass('animate-shake-horizontal');
        }
    };
    
    const handleNextQuestion = () => {
        if(currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedAnswer(null);
            setIsAnswered(false);
            setAnimationClass('');
        } else {
            onQuizComplete(); // Award XP for finishing
            setShowResults(true);
        }
    };
    
    const handleTryAgain = () => {
        // Reruns generator on the same text
        onGenerate(quizText);
    };

    const handleNewQuiz = () => {
        // Resets everything
        setText('');
        setQuizText('');
        onGenerate(''); // Clears questions in parent
        setShowResults(false);
    };

    const getOptionClass = (option: string) => {
        const currentQ = questions[currentQuestionIndex];
        if (!isAnswered) return 'bg-[var(--color-bg)] hover:bg-opacity-70 border-[var(--color-border)]';
        if (option === currentQ.answer) return 'bg-green-500/30 text-[var(--color-text-primary)] border-green-500/50 ring-2 ring-green-500';
        if (option === selectedAnswer) return 'bg-red-500/30 text-[var(--color-text-primary)] border-red-500/50';
        return 'bg-[var(--color-bg)] border-[var(--color-border)] opacity-60';
    }

    if(showResults) {
        return (
            <div className="p-4 max-w-md mx-auto text-center animate-pop-in flex flex-col justify-center h-full">
                <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">Quiz Complete! 🥳</h2>
                <p className="text-lg text-[var(--color-text-secondary)] mt-2">You scored</p>
                <p className="text-6xl font-extrabold my-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 animate-score-pop-in">{score}/{questions.length}</p>
                <p className="text-lg font-semibold text-yellow-400">You earned +5 XP!</p>
                <button onClick={handleTryAgain} className="mt-8 w-full bg-purple-500 text-white font-bold py-3 rounded-xl">Try Another Quiz on Same Topic</button>
                <button onClick={handleNewQuiz} className="mt-2 w-full text-[var(--color-text-secondary)] font-bold py-3 rounded-xl">Generate New Quiz</button>
            </div>
        )
    }

    if(questions.length > 0 && !showResults) {
        const question = questions[currentQuestionIndex];
        return (
            <div className="p-4 max-w-md mx-auto animate-pop-in flex flex-col h-full">
                 <div className="w-full bg-[var(--color-panel-bg)] rounded-full h-2.5 mb-4 border border-[var(--color-border)]">
                    <div className="bg-green-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}></div>
                </div>
                <div className="flex-1">
                    <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6">{question.question}</h2>
                    <div className="space-y-3">
                        {question.options.map((option, i) => (
                             <button key={i} onClick={() => handleAnswerSelect(option)}
                                className={`w-full text-left p-4 rounded-lg font-semibold transition-all duration-300 border text-[var(--color-text-primary)] ${getOptionClass(option)} ${selectedAnswer === option ? animationClass : ''}`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                    {isAnswered && (
                         <div className="mt-6 p-4 rounded-lg bg-[var(--color-panel-bg)] animate-card-slide-in">
                            <h3 className={`font-bold ${selectedAnswer === question.answer ? 'text-green-400' : 'text-red-400'}`}>{selectedAnswer === question.answer ? 'Correct!' : 'Not quite!'}</h3>
                            <p className="text-sm text-[var(--color-text-secondary)] mt-1">{question.explanation}</p>
                        </div>
                    )}
                </div>
                {isAnswered && (
                     <button onClick={handleNextQuestion} className="w-full bg-purple-500 text-white font-bold py-3.5 rounded-xl mt-6">
                        {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                    </button>
                )}
            </div>
        )
    }

    return (
        <div className="p-4 max-w-4xl mx-auto animate-pop-in">
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4 px-2">Quiz Generator 🧠</h1>
            <div className="p-4 bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)]">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste a chapter, article, or notes here..."
                    className="w-full h-40 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-3 text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                    disabled={isLoading}
                />
                <button
                    onClick={handleGenerate}
                    disabled={isLoading || !text.trim()}
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/20"
                >
                    {isLoading ? <LoadingIcon /> : <><MagicWandIcon className="w-5 h-5"/> Generate Quiz</>}
                </button>
            </div>
             {error && <p className="text-center text-red-400 mt-4">{error}</p>}
        </div>
    );
};

export default QuizView;