
import React, { useState, useMemo } from 'react';
import { UserProfile } from '../types';
import TrophyIcon from './icons/TrophyIcon';
import XPIcon from './icons/XPIcon';
import UsersIcon from './icons/UsersIcon';

// -- Local Components for the new design --

const PodiumItem: React.FC<{ profile: UserProfile; rank: number; delay: number; }> = ({ profile, rank, delay }) => {
    const medal = ['🥇', '🥈', '🥉'][rank - 1];
    const itemStyles = {
        transform: rank === 1 ? 'translateY(-1rem) scale(1.1)' : 'translateY(0) scale(1)',
        zIndex: rank === 1 ? 10 : 1,
        borderColor: rank === 1 ? 'var(--purple-light)' : 'var(--color-border)',
        animationDelay: `${delay}ms`
    };
    
    return (
        <div className="flex-1 max-w-[120px] flex flex-col items-center gap-2 p-2 sm:p-4 rounded-xl border-2 transition-transform duration-500 animate-pop-in bg-[var(--color-panel-bg)]" style={itemStyles}>
             <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-500/20 flex items-center justify-center text-3xl sm:text-4xl">
                    {profile.avatar}
                </div>
                <div className="absolute -bottom-2 -right-2 text-3xl sm:text-4xl">{medal}</div>
             </div>
             <p className="font-bold text-sm sm:text-base text-[var(--color-text-primary)] truncate w-full text-center">{profile.name}</p>
            <p className="text-xs sm:text-sm text-yellow-400 flex items-center gap-1 font-semibold">
              <XPIcon className="w-3 h-3 sm:w-4 sm:h-4" />
              {profile.xp.toLocaleString()} XP
            </p>
        </div>
    );
};

const Podium: React.FC<{ topThree: UserProfile[]; }> = ({ topThree }) => {
    if (!topThree || topThree.length === 0) return null;
    
    const podiumUsers = topThree.map((profile, index) => ({ profile, rank: index + 1 }));
    const displayOrder = [2, 1, 3];
    const orderedItems = displayOrder.map(rank => 
        podiumUsers.find(p => p.rank === rank)
    ).filter(Boolean);

    return (
        <div className="flex justify-center items-end gap-2 sm:gap-4 mb-8 mt-4">
            {orderedItems.map((p, index) => (
                <PodiumItem key={p.profile.id} profile={p.profile} rank={p.rank} delay={index * 150}/>
            ))}
        </div>
    )
};

const RankListItem: React.FC<{ rank: number; profile: UserProfile; isCurrentUser: boolean; index: number; }> = ({ rank, profile, isCurrentUser, index }) => (
    <div
      className={`p-3 rounded-2xl flex items-center gap-4 border transition-all animate-slide-in-left ${
        isCurrentUser ? 'bg-purple-500/10 border-purple-500/30' : 'bg-[var(--color-panel-bg)] border-[var(--color-border)]'
      }`}
      style={{ animationDelay: `${Math.min(index, 20) * 50}ms` }}
    >
      <div className="w-10 text-center text-lg font-bold text-[var(--color-text-secondary)] flex-shrink-0">{rank}</div>
      <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-2xl flex-shrink-0">{profile.avatar}</div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-[var(--color-text-primary)] truncate flex items-center">
            {profile.name}
            {isCurrentUser && <span className="ml-2 text-xs font-normal bg-purple-500 text-white px-2 py-0.5 rounded-full">You</span>}
        </p>
        <p className="text-sm text-yellow-400 flex items-center gap-1"><XPIcon className="w-4 h-4" />{profile.xp.toLocaleString()} XP</p>
      </div>
    </div>
  );

// -- Main Leaderboard Component --

interface LeaderboardViewProps {
  user: UserProfile;
  allUsers: UserProfile[];
}

const LeaderboardView: React.FC<LeaderboardViewProps> = ({ user, allUsers }) => {
  const [activeTab, setActiveTab] = useState<'global' | 'friends'>('global');

  const { globalRanking, friendsRanking } = useMemo(() => {
    // Ensure the current user's data is authoritative by filtering out any user with the same ID from the mock list.
    const otherUsers = allUsers.filter(u => u.id !== user.id);
    
    // Global Ranking: Combine the definitive current user with all other users.
    const allCombinedUsers = [...otherUsers, user];
    const sortedGlobal = allCombinedUsers.sort((a, b) => b.xp - a.xp);

    // Friends Ranking: Find friend profiles from the other users list.
    const friendProfiles = otherUsers.filter(u => user.friends.includes(u.id));
    // Combine the definitive current user with their friends.
    const friendsAndUser = [user, ...friendProfiles];
    const sortedFriends = friendsAndUser.sort((a, b) => b.xp - a.xp);

    return { globalRanking: sortedGlobal, friendsRanking: sortedFriends };
  }, [allUsers, user]);

  const activeRanking = activeTab === 'global' ? globalRanking : friendsRanking;
  const topThree = activeRanking.slice(0, 3);
  const restOfRanking = activeRanking.slice(3);
  
  const currentUserRank = activeRanking.findIndex(u => u.id === user.id) + 1;
  const currentUserData = activeRanking.find(u => u.id === user.id);
  const isUserInPodium = currentUserRank > 0 && currentUserRank <= 3;


  return (
    <div className="p-4 max-w-4xl mx-auto animate-pop-in">
      <header className="flex items-center gap-3 mb-6 px-2">
        <TrophyIcon className="w-8 h-8 text-yellow-400" />
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Leaderboard</h1>
      </header>

      <div className="flex gap-2 p-1.5 bg-[var(--color-bg)] rounded-xl mb-6 border border-[var(--color-border)]">
        <button
          onClick={() => setActiveTab('global')}
          className={`flex-1 p-2 rounded-lg font-semibold transition-colors ${
            activeTab === 'global' ? 'bg-purple-500 text-white shadow' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-panel-bg)]'
          }`}
        >
          Global
        </button>
        <button
          onClick={() => setActiveTab('friends')}
          className={`flex-1 p-2 rounded-lg font-semibold transition-colors ${
            activeTab === 'friends' ? 'bg-purple-500 text-white shadow' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-panel-bg)]'
          }`}
        >
          Friends
        </button>
      </div>

      {activeRanking.length > 0 ? (
        <>
            <Podium topThree={topThree} />
            
            {restOfRanking.length > 0 && (
                <div className="space-y-3 pb-32">
                    {restOfRanking.map((profile, index) => (
                    <RankListItem
                        key={profile.id}
                        rank={index + 4}
                        profile={profile}
                        isCurrentUser={profile.id === user.id}
                        index={index}
                    />
                    ))}
                </div>
            )}
        </>
      ) : (
        <div className="text-center py-16 px-4">
            <UsersIcon className="w-16 h-16 mx-auto text-[var(--color-text-secondary)] mb-4" />
            <h3 className="text-xl font-bold text-[var(--color-text-primary)]">Friends Leaderboard is Empty</h3>
            <p className="text-[var(--color-text-secondary)] mt-2 mb-6 max-w-sm mx-auto">Add friends from your profile to see how you rank against them!</p>
        </div>
      )}
      
      {currentUserData && !isUserInPodium && (
        <div className="fixed bottom-20 left-0 right-0 p-4 z-10 pointer-events-none">
            <div className="max-w-4xl mx-auto pointer-events-auto">
                <RankListItem rank={currentUserRank} profile={currentUserData} isCurrentUser={true} index={0} />
            </div>
        </div>
      )}
    </div>
  );
};

export default LeaderboardView;
