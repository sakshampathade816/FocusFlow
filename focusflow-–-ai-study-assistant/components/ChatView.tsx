import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, ChatMessage } from '../types';
import SendIcon from './icons/SendIcon';
import LoadingIcon from './icons/LoadingIcon';

interface ChatViewProps {
  user: UserProfile;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const ChatView: React.FC<ChatViewProps> = ({ user, messages, onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full p-4 max-w-2xl mx-auto animate-pop-in">
      <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4 px-2">AI Assistant</h1>
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-end gap-3 ${msg.role === 'user' ? 'justify-end animate-slide-in-right' : 'justify-start animate-slide-in-left'}`}>
            {msg.role === 'model' && <span className="text-2xl w-10 h-10 bg-[var(--color-panel-bg)] rounded-full flex items-center justify-center flex-shrink-0">🤖</span>}
            <div
              className={`max-w-md p-4 rounded-2xl whitespace-pre-wrap ${
                msg.role === 'user' 
                ? 'bg-blue-500 text-white rounded-br-lg' 
                : 'bg-[var(--color-panel-bg)] text-[var(--color-text-primary)] rounded-bl-lg'
              }`}
            >
              {msg.text}
            </div>
            {msg.role === 'user' && <span className="text-2xl w-10 h-10 bg-[var(--color-panel-bg)] rounded-full flex items-center justify-center flex-shrink-0">{user.avatar}</span>}
          </div>
        ))}
         {isLoading && (
          <div className="flex items-end gap-3 justify-start animate-slide-in-left">
            <span className="text-2xl w-10 h-10 bg-[var(--color-panel-bg)] rounded-full flex items-center justify-center flex-shrink-0">🤖</span>
            <div className="max-w-md p-4 rounded-2xl rounded-bl-lg bg-[var(--color-panel-bg)]">
                <LoadingIcon />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="mt-4 flex gap-2 p-2 bg-[var(--color-panel-bg)] rounded-xl border border-[var(--color-border)]">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything..."
          className="flex-1 bg-transparent px-2 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none"
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="p-2 rounded-lg bg-blue-500 text-white disabled:bg-gray-500 disabled:opacity-50 transition-colors"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ChatView;