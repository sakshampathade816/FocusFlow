import React, { useState } from 'react';
import { UserProfile, AppView } from '../types';
import { mockUsers } from '../data/mockUsers';
import ChatIcon from './icons/ChatIcon';

interface FriendsViewProps {
  user: UserProfile;
  onNavigate: (view: AppView, friendId?: string) => void;
  onAddFriend: (link: string) => boolean;
}

const FriendsView: React.FC<FriendsViewProps> = ({ user, onNavigate, onAddFriend }) => {
    const [linkInput, setLinkInput] = useState('');
    const [message, setMessage] = useState<{text: string; type: 'success' | 'error'} | null>(null);

    const friends = user.friends.map(friendId => mockUsers.find(u => u.id === friendId)).filter(Boolean) as UserProfile[];

    const handleCopyLink = () => {
        const connectLink = `https://focusflow.app/connect?id=${user.id}`;
        navigator.clipboard.writeText(connectLink);
        setMessage({ text: 'Connect link copied!', type: 'success' });
        setTimeout(() => setMessage(null), 3000);
    };

    const handleAddFriendSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const success = onAddFriend(linkInput);
        if (success) {
            setMessage({ text: 'Friend added successfully!', type: 'success' });
            setLinkInput('');
        } else {
            setMessage({ text: 'Invalid link or friend already added.', type: 'error' });
        }
        setTimeout(() => setMessage(null), 3000);
    };

    return (
        <div className="p-4 max-w-4xl mx-auto animate-pop-in">
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-6 px-2">Friends</h1>
            
            {/* Add Friend Section */}
            <div className="p-5 bg-[var(--color-panel-bg)] rounded-2xl border border-[var(--color-border)] mb-8">
                <h3 className="font-bold text-lg text-[var(--color-text-primary)] mb-3">Add a Friend</h3>
                <form onSubmit={handleAddFriendSubmit} className="flex flex-col sm:flex-row gap-2">
                    <input 
                        type="text"
                        value={linkInput}
                        onChange={(e) => setLinkInput(e.target.value)}
                        placeholder="Paste connect link here"
                        className="flex-1 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-4 py-2.5 text-[var(--color-text-primary)] placeholder-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--purple-light)]"
                    />
                    <button type="submit" className="bg-purple-500 text-white font-bold py-2.5 px-4 rounded-lg hover:opacity-90 transition-opacity">Add</button>
                </form>
                <button onClick={handleCopyLink} className="mt-3 w-full text-center font-semibold text-purple-400 hover:text-purple-300 transition-colors">
                    Copy My Connect Link
                </button>
                {message && <p className={`text-sm text-center mt-3 ${message.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>{message.text}</p>}
            </div>

            {/* Friend List */}
            <div>
                 <h3 className="font-bold text-lg text-[var(--color-text-primary)] mb-4 px-2">Your Friends ({friends.length})</h3>
                 {friends.length > 0 ? (
                    <div className="space-y-3">
                        {friends.map(friend => (
                            <div key={friend.id} className="p-4 bg-[var(--color-panel-bg)] rounded-2xl flex items-center justify-between border border-[var(--color-border)]">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-2xl">{friend.avatar}</div>
                                    <div>
                                        <p className="font-bold text-[var(--color-text-primary)]">{friend.name}</p>
                                        <p className="text-sm text-yellow-400">{friend.xp} XP</p>
                                    </div>
                                </div>
                                <button onClick={() => onNavigate('friendChat', friend.id)} className="p-3 rounded-full bg-blue-500 text-white hover:opacity-90 transition-opacity">
                                    <ChatIcon className="w-6 h-6"/>
                                </button>
                            </div>
                        ))}
                    </div>
                 ) : (
                    <p className="text-center text-[var(--color-text-secondary)] py-8">You haven't added any friends yet. Share your connect link to get started!</p>
                 )}
            </div>
        </div>
    );
};

export default FriendsView;