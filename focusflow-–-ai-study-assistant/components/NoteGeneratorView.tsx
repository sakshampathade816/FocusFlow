import React, { useState, useRef, useEffect } from 'react';
import { UserProfile } from '../types';
import { generateTextFromImage } from '../services/geminiService';
import MagicWandIcon from './icons/MagicWandIcon';
import MicIcon from './icons/MicIcon';
import UploadIcon from './icons/UploadIcon';
import LoadingIcon from './icons/LoadingIcon';
import CloseIcon from './icons/CloseIcon';
import HeartIcon from './icons/HeartIcon';
import { marked } from 'marked';

interface NoteGeneratorViewProps {
  user: UserProfile;
  notes: string;
  onGenerate: (text: string) => void;
  isLoading: boolean;
  error: string | null;
}

const NoteOutput: React.FC<{ markdown: string }> = ({ markdown }) => {
    // Using the 'marked' library to convert markdown to HTML
    const rawMarkup = marked.parse(markdown) as string;
    
    return (
        <div className="p-5 bg-[var(--color-bg-offset)] rounded-2xl border border-[var(--color-border)]">
            <style>{`
                .note-content h1, .note-content h2, .note-content h3 { font-weight: bold; margin-top: 1.5em; margin-bottom: 0.75em; color: var(--color-text-primary); }
                .note-content h1 { font-size: 1.5rem; }
                .note-content h2 { font-size: 1.25rem; }
                .note-content h3 { font-size: 1.1rem; }
                .note-content p { margin-bottom: 1em; line-height: 1.6; color: var(--color-text-secondary); }
                .note-content strong { color: var(--color-text-primary); font-weight: bold; }
                .note-content ul, .note-content ol { margin-left: 1.5rem; margin-bottom: 1em; color: var(--color-text-secondary); list-style-position: outside; }
                .note-content ul { list-style-type: disc; }
                .note-content ol { list-style-type: decimal; }
                .note-content li { margin-bottom: 0.5em; }
                .note-content blockquote { border-left: 4px solid var(--color-border); padding-left: 1rem; color: var(--color-text-tertiary); font-style: italic; margin: 1em 0; }
                .note-content code { background-color: var(--color-bg); padding: 0.2rem 0.4rem; border-radius: 4px; font-family: monospace; font-size: 0.9em; color: var(--color-text-primary); }
                .note-content a { color: var(--purple-light); text-decoration: underline; }
            `}</style>
             <div className="note-content" dangerouslySetInnerHTML={{ __html: rawMarkup }} />
        </div>
    );
};


const supportedLanguages = [
    { code: 'en-US', name: 'English (US)' },
    { code: 'mr-IN', name: 'Marathi (मराठी)' },
    { code: 'hi-IN', name: 'Hindi (हिन्दी)' },
    { code: 'es-ES', name: 'Español (España)' },
    { code: 'fr-FR', name: 'Français' },
];

const LanguageSelectionModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    onSelect: (langCode: string) => void;
    currentLang: string;
}> = ({ isOpen, onClose, onSelect, currentLang }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop-in" onClick={onClose}>
            <div 
                className="bg-[var(--color-panel-bg)] border border-[var(--color-border)] rounded-2xl w-full max-w-sm flex flex-col shadow-2xl"
                onClick={e => e.stopPropagation()}
            >
                <header className="p-5 flex justify-between items-center border-b border-[var(--color-border)]">
                    <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Select Language</h2>
                    <button onClick={onClose} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                        <CloseIcon className="w-7 h-7" />
                    </button>
                </header>
                <div className="p-4 space-y-2 max-h-[60vh] overflow-y-auto">
                    {supportedLanguages.map(lang => (
                        <button
                            key={lang.code}
                            onClick={() => onSelect(lang.code)}
                            className={`w-full text-left p-3 rounded-lg font-semibold transition-colors ${
                                currentLang === lang.code 
                                ? 'bg-purple-500/20 text-[var(--purple-light)]' 
                                : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-offset)]'
                            }`}
                        >
                            {lang.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

const NoteGeneratorView: React.FC<NoteGeneratorViewProps> = ({ notes, onGenerate, isLoading, error: initialError }) => {
    const [text, setText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState<string | null>(initialError);
    const [selectedLanguage, setSelectedLanguage] = useState('en-US');
    const [isLangModalOpen, setIsLangModalOpen] = useState(false);
    const recognitionRef = useRef<any>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Voice Input Logic
    useEffect(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn("Speech recognition not supported in this browser.");
            return;
        }
        
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        
        recognition.onresult = (event: any) => {
            let interimTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    setText(prev => prev + event.results[i][0].transcript + '. ');
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
        };

        recognition.onerror = (event: any) => {
            console.error("Speech recognition error:", event.error);
            setError(`Speech recognition error: ${event.error}`);
            setIsListening(false);
        };
        
        recognition.onend = () => {
             setIsListening(false);
        }

        recognitionRef.current = recognition;
    }, []);

    const handleToggleListening = () => {
        if (!recognitionRef.current) return;
        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            recognitionRef.current.lang = selectedLanguage;
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    const handleSelectLanguage = (langCode: string) => {
        setSelectedLanguage(langCode);
        setIsLangModalOpen(false);
    }

    // Image Upload Logic
    const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setError(null);
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
            try {
                const base64String = (reader.result as string).split(',')[1];
                const extractedText = await generateTextFromImage(base64String, file.type);
                setText(prev => prev + extractedText + '\n');
            } catch (e) {
                setError((e as Error).message);
            }
        };
        reader.onerror = () => {
            setError("Failed to read the image file.");
        };
    };

    const handleGenerate = () => {
        if (text.trim() && !isLoading) {
            setError(null);
            onGenerate(text);
        }
    };
    
    useEffect(() => { setError(initialError) }, [initialError]);

    return (
        <div className="p-4 max-w-4xl mx-auto animate-pop-in">
             <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4 px-2">📖 Smart Note Generator</h1>
            <div className="p-4 bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)]">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste your notes, an article, or just type a topic..."
                    className="w-full h-40 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-3 text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                    disabled={isLoading}
                />
                 <div className="mt-4 flex flex-col sm:flex-row gap-2">
                     <div className="flex-1 flex gap-2">
                        <button onClick={handleToggleListening} className={`flex-grow flex items-center justify-center gap-2 bg-[var(--color-bg)] font-semibold py-2 px-4 rounded-xl border border-[var(--color-border)] hover:bg-opacity-70 transition-colors ${isListening ? 'text-red-400' : 'text-[var(--color-text-secondary)]'}`}>
                            <MicIcon className="w-5 h-5"/> {isListening ? 'Stop Listening' : 'Voice Input'}
                        </button>
                        <button 
                            onClick={() => setIsLangModalOpen(true)} 
                            className="flex-shrink-0 flex items-center justify-center gap-2 bg-[var(--color-bg)] text-red-400 font-semibold p-3 rounded-xl border border-[var(--color-border)] hover:bg-opacity-70 transition-colors"
                            aria-label="Select language"
                        >
                            <HeartIcon className="w-5 h-5"/>
                        </button>
                    </div>
                    <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 bg-[var(--color-bg)] text-[var(--color-text-secondary)] font-semibold py-2 px-4 rounded-xl border border-[var(--color-border)] hover:bg-opacity-70 transition-colors">
                        <UploadIcon className="w-5 h-5"/> Upload Image
                    </button>
                 </div>
                <button
                    onClick={handleGenerate}
                    disabled={isLoading || !text.trim()}
                    className="mt-2 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/20"
                >
                    {isLoading ? <LoadingIcon /> : <><MagicWandIcon className="w-5 h-5"/> Generate Notes (+10 XP)</>}
                </button>
            </div>
            
            {error && <p className="text-center text-red-400 mt-4">{error}</p>}
            
            {notes && !isLoading && (
                 <div className="mt-8">
                    <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4 px-2">Your AI-Generated Notes</h2>
                    <NoteOutput markdown={notes} />
                 </div>
            )}
            <LanguageSelectionModal
                isOpen={isLangModalOpen}
                onClose={() => setIsLangModalOpen(false)}
                onSelect={handleSelectLanguage}
                currentLang={selectedLanguage}
            />
        </div>
    );
};

export default NoteGeneratorView;