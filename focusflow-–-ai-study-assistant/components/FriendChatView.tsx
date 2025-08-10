import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, FriendChatMessage } from '../types';
import SendIcon from './icons/SendIcon';
import CloseIcon from './icons/CloseIcon'; // Using close as a back arrow for now

const BackArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.828 12l4.95-4.95-1.414-1.414L8 12l6.364 6.364 1.414-1.414z"/></svg>
);


interface FriendChatViewProps {
  user: UserProfile;
  friend: UserProfile;
  messages: FriendChatMessage[];
  onSendMessage: (friendId: string, text: string) => void;
  onBack: () => void;
}

const FriendChatView: React.FC<FriendChatViewProps> = ({ user, friend, messages, onSendMessage, onBack }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (input.trim()) {
            onSendMessage(friend.id, input.trim());
            setInput('');
        }
    };
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
          handleSend();
        }
    };

    return (
        <div className="flex flex-col h-full max-w-2xl mx-auto animate-pop-in">
             <header className="p-4 flex items-center gap-4 bg-[var(--color-bg)] sticky top-0 z-10 border-b border-[var(--color-border)]">
                <button onClick={onBack} className="text-[var(--color-text-primary)]">
                    <BackArrowIcon className="w-6 h-6"/>
                </button>
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-xl">{friend.avatar}</div>
                <h1 className="text-xl font-bold text-[var(--color-text-primary)]">{friend.name}</h1>
             </header>
             <div className="flex-1 overflow-y-auto space-y-4 p-4">
                {messages.map((msg) => {
                    const isSender = msg.senderId === user.id;
                    const senderProfile = isSender ? user : friend;
                    return (
                         <div key={msg.id} className={`flex items-end gap-3 ${isSender ? 'justify-end' : 'justify-start'}`}>
                            {!isSender && <span className="text-2xl w-10 h-10 bg-[var(--color-panel-bg)] rounded-full flex items-center justify-center flex-shrink-0">{senderProfile.avatar}</span>}
                            <div
                            className={`max-w-md p-4 rounded-2xl whitespace-pre-wrap ${
                                isSender 
                                ? 'bg-blue-500 text-white rounded-br-lg' 
                                : 'bg-[var(--color-panel-bg)] text-[var(--color-text-primary)] rounded-bl-lg'
                            }`}
                            >
                            {msg.text}
                            </div>
                            {isSender && <span className="text-2xl w-10 h-10 bg-[var(--color-panel-bg)] rounded-full flex items-center justify-center flex-shrink-0">{senderProfile.avatar}</span>}
                        </div>
                    )
                })}
                <div ref={messagesEndRef} />
             </div>
             <div className="p-2 m-2 bg-[var(--color-panel-bg)] rounded-xl border border-[var(--color-border)] flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={`Message ${friend.name}`}
                    className="flex-1 bg-transparent px-2 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none"
                />
                <button
                    onClick={handleSend}
                    disabled={!input.trim()}
                    className="p-2 rounded-lg bg-blue-500 text-white disabled:bg-gray-500 disabled:opacity-50 transition-colors"
                >
                    <SendIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    )
};

export default FriendChatView;