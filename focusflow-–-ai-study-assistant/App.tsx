


import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { UserProfile, AppView, Flashcard, QuizQuestion, ChatMessage, FriendChatMessage, StudyTask, StudyTaskStatus, StudyTaskUpdatePayload } from './types';
import { isApiKeySet, generateFlashcards, generateQuiz, getAIChatResponse, getAIPersonalFeedback, generateNotesFromText } from './services/geminiService';
import { calculateLevelInfo } from './components/XPDisplay';
import { mockUsers } from './data/mockUsers';
import { DEFAULT_SUBJECTS } from './data/subjects';

import FocusFlowLogo from './components/icons/FocusFlowLogo';
import OnboardingView from './components/OnboardingView';
import DashboardView from './components/DashboardView';
import NoteGeneratorView from './components/NoteGeneratorView';
import FlashcardView from './components/FlashcardView';
import QuizView from './components/QuizView';
import ChatView from './components/ChatView';
import BottomNavBar from './components/BottomNavBar';
import SettingsModal from './components/SettingsModal';
import TrackerView from './components/TrackerView';
import TasksView from './components/TasksView';
import ProfileView from './components/ProfileView';
import FriendsView from './components/FriendsView';
import FriendChatView from './components/FriendChatView';
import WelcomeView from './components/WelcomeView';
import AddTaskModal from './components/AddTaskModal';


const AIPFeedbackModal: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-pop-in" onClick={onClose}>
        <div className="bg-[var(--color-panel-bg)] border border-[var(--color-border)] rounded-2xl w-full max-w-md flex flex-col items-center text-center shadow-2xl p-8" onClick={e => e.stopPropagation()}>
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">A Tip from Your AI Buddy!</h2>
            <p className="text-[var(--color-text-secondary)] mb-6">{message}</p>
            <button onClick={onClose} className="w-full bg-purple-500 text-white font-bold py-2 px-4 rounded-xl hover:opacity-90 transition-opacity">
                Got it!
            </button>
        </div>
    </div>
);

const LevelUpAnimation: React.FC<{level: number}> = ({level}) => {
    const confetti = Array.from({ length: 30 });
    const colors = ['#a855f7', '#6366f1', '#f472b6', '#4ade80', '#facc15'];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="relative flex flex-col items-center">
                 <div className="absolute inset-0 flex items-center justify-center">
                    {confetti.map((_, i) => (
                        <div key={i} className="confetti-piece" style={{
                            left: `${Math.random() * 100}%`,
                            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                            animationDelay: `${Math.random() * 0.5}s`,
                        }}></div>
                    ))}
                </div>
                <div className="bg-[var(--color-panel-bg-translucent)] backdrop-blur-md p-8 rounded-2xl text-center shadow-2xl animate-pop-in border border-[var(--color-border)]">
                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2">Level Up!</h2>
                    <p className="text-xl font-bold text-[var(--color-text-primary)]">You've reached Level {level}!</p>
                </div>
            </div>
        </div>
    );
};


const App: React.FC = () => {
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [apiKeyMissing, setApiKeyMissing] = useState(false);
    const [currentView, setCurrentView] = useState<AppView>('dashboard');
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [showWelcome, setShowWelcome] = useState(true);
    const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);

    // Feature-specific state
    const [generatedNotes, setGeneratedNotes] = useState<string>('');
    const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
    const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [friendChats, setFriendChats] = useState<Record<string, FriendChatMessage[]>>({});
    const [activeFriendId, setActiveFriendId] = useState<string | null>(null);
    const [tasks, setTasks] = useState<StudyTask[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showLevelUp, setShowLevelUp] = useState(false);
    const [aiFeedback, setAIFeedback] = useState<string | null>(null);
    
    const levelInfo = useMemo(() => {
        if (!userProfile) return null;
        return calculateLevelInfo(userProfile.xp);
    }, [userProfile]);
    
    // Load user data from local storage on mount
    useEffect(() => {
        if (!isApiKeySet()) {
            setApiKeyMissing(true);
        }

        try {
            const savedUser = localStorage.getItem('focusflow-user');
            if (savedUser) {
                const user = JSON.parse(savedUser);
                setUserProfile({
                    ...user,
                    friends: user.friends ?? [],
                    isSyncedWithGoogle: user.isSyncedWithGoogle ?? false,
                });
            }
             const savedChats = localStorage.getItem('focusflow-friend-chats');
            if (savedChats) {
                setFriendChats(JSON.parse(savedChats));
            }
            const savedTasks = localStorage.getItem('focusflow-tasks');
            if (savedTasks) {
                setTasks(JSON.parse(savedTasks) as StudyTask[]);
            } else {
                setTasks([
                    { id: 'task_1', title: 'Review Biology Chapter 5', status: 'completed', subjectId: 'sci', dueDate: '2024-05-23', taskType: 'reading' },
                    { id: 'task_2', title: 'Solve 10 algebra problems', status: 'active', subjectId: 'math', dueDate: '2024-05-23', taskType: 'practice' },
                    { id: 'task_3', title: 'Start Pomodoro for Physics', status: 'active', subjectId: 'sci', dueDate: '2024-05-23', taskType: 'practice' },
                ]);
            }
        } catch (e) {
            console.error("Failed to parse data from localStorage", e);
            localStorage.removeItem('focusflow-user');
            localStorage.removeItem('focusflow-friend-chats');
            localStorage.removeItem('focusflow-tasks');
        }
    }, []);

    // Save user data to local storage on change
    useEffect(() => {
      if (userProfile) {
        localStorage.setItem('focusflow-user', JSON.stringify(userProfile));
      }
      if (Object.keys(friendChats).length > 0) {
        localStorage.setItem('focusflow-friend-chats', JSON.stringify(friendChats));
      }
      if (tasks.length > 0) {
        localStorage.setItem('focusflow-tasks', JSON.stringify(tasks));
      }
    }, [userProfile, friendChats, tasks]);
    
    const handleContinueFromWelcome = () => {
        setShowWelcome(false);
    };

    const handleNavigate = useCallback((view: AppView, friendId?: string) => {
        if (view === 'friendChat' && friendId) {
            setActiveFriendId(friendId);
        } else {
            setActiveFriendId(null);
        }
        setCurrentView(view);
    }, []);

    const handleSessionComplete = useCallback((xpGained: number, type: 'quiz' | 'pomodoro' | 'flashcards' | 'notes' | 'chat' | 'practice', durationMinutes: number) => {
        if (!userProfile) return;

        const { level: oldLevel } = calculateLevelInfo(userProfile.xp);
        const newXp = userProfile.xp + xpGained;
        const { level: newLevel } = calculateLevelInfo(newXp);
        
        let newBadges = [...userProfile.badges];
        if (newXp >= 100 && !newBadges.includes('🚀 100 XP Achieved')) newBadges.push('🚀 100 XP Achieved');
        if (type === 'quiz' && !newBadges.includes('🥇 First Quiz Completed')) newBadges.push('🥇 First Quiz Completed');
        if (type === 'pomodoro' && userProfile.sessionCount === 4 && !newBadges.includes('⏰ Completed 5 Study Sessions')) newBadges.push('⏰ Completed 5 Study Sessions');
        if (type === 'chat' && !newBadges.includes('💬 Asked 10 Questions')) newBadges.push('💬 Asked 10 Questions');


        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        const lastDate = userProfile.lastActiveDate ? new Date(userProfile.lastActiveDate) : null;
        let newStreak = userProfile.streak;

        if (lastDate) {
            const diffTime = today.getTime() - lastDate.getTime();
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
            if (diffDays === 1) {
                newStreak += 1;
            } else if (diffDays > 1) {
                newStreak = 1;
            }
        } else {
            newStreak = 1;
        }
        
        if (newStreak >= 3 && !newBadges.includes('🔥 3-Day Streak')) newBadges.push('🔥 3-Day Streak');

        const newSessionCount = (userProfile.sessionCount || 0) + 1;
        if (newSessionCount > 0 && newSessionCount % 5 === 0) {
            getAIPersonalFeedback().then(setAIFeedback);
        }
        
        const newStudyStats = {...userProfile.studyStats};
        newStudyStats[todayStr] = (newStudyStats[todayStr] || 0) + durationMinutes;

        setUserProfile({
            ...userProfile,
            xp: newXp,
            badges: newBadges,
            streak: newStreak,
            lastActiveDate: today.toISOString(),
            sessionCount: newSessionCount,
            studyStats: newStudyStats,
        });
        
        if (newLevel > oldLevel) {
            setShowLevelUp(true);
            setTimeout(() => setShowLevelUp(false), 3000);
        }
    }, [userProfile]);

    const handleUpdateTask = useCallback((taskId: string, updates: Partial<Omit<StudyTask, 'id'>>) => {
        setTasks(currentTasks =>
            currentTasks.map(task =>
                task.id === taskId ? { ...task, ...updates } : task
            )
        );
    }, []);

    const handleToggleTaskStatus = useCallback((taskId: string) => {
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;
        
        const isNowCompleted = task.status !== 'completed';
        handleUpdateTask(taskId, { status: isNowCompleted ? 'completed' : 'active' });
        
        if (isNowCompleted) {
            handleSessionComplete(5, 'practice', 1);
        }
    }, [tasks, handleUpdateTask, handleSessionComplete]);
    
    const handleAddTask = useCallback((newTaskData: Omit<StudyTask, 'id' | 'status'>) => {
        const newTask: StudyTask = {
            id: `task_${Date.now()}`,
            status: 'active',
            ...newTaskData,
        };
        setTasks(prevTasks => [...prevTasks, newTask]);
        setIsAddTaskModalOpen(false);
    }, []);

    const handleDeleteTask = useCallback((taskId: string) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            setTasks(currentTasks => currentTasks.filter(task => task.id !== taskId));
        }
    }, []);

    const handleCompleteOnboarding = (name: string, avatar: string, details: {
        classGrade: string;
        division: string;
        board: string;
        phoneNumber: string;
        email: string;
      }) => {
        const baseUser = mockUsers[0];
        const newUser: UserProfile = {
            ...baseUser,
            name,
            avatar,
            xp: 0,
            streak: 0,
            badges: [],
            lastActiveDate: null,
            sessionCount: 0,
            studyStats: {},
            friends: [],
            isSyncedWithGoogle: false,
            ...details,
        };
        setUserProfile(newUser);
        const newTasks: StudyTask[] = [
            { id: 'task_1', title: 'Complete your first Pomodoro session', status: 'active', subjectId: 'meta', dueDate: '2024-05-23', taskType: 'practice' },
            { id: 'task_2', title: 'Generate your first set of notes', status: 'active', subjectId: 'meta', dueDate: '2024-05-23', taskType: 'reading' },
            { id: 'task_3', title: 'Take your first quiz', status: 'active', subjectId: 'meta', dueDate: '2024-05-23', taskType: 'quiz' },
        ];
        setTasks(newTasks);
    };

    const handleAddFriend = (link: string): boolean => {
        if (!userProfile) return false;
        try {
            const url = new URL(link);
            const friendId = url.searchParams.get('id');

            if (!friendId) return false;
            if (friendId === userProfile.id) return false; // Can't add self
            if (userProfile.friends.includes(friendId)) return false; // Already a friend

            const friendExists = mockUsers.some(u => u.id === friendId);
            if (friendExists) {
                setUserProfile(prev => ({
                    ...prev!,
                    friends: [...prev!.friends, friendId],
                }));
                return true;
            }
        } catch (error) {
            console.error("Invalid connect link", error);
            return false;
        }
        return false;
    };

    const handleSendFriendMessage = (friendId: string, text: string) => {
        if (!userProfile) return;

        const newMessage: FriendChatMessage = {
            id: `chat_${Date.now()}`,
            senderId: userProfile.id,
            text,
            timestamp: Date.now()
        };

        setFriendChats(prev => {
            const newChats = { ...prev };
            const currentChat = newChats[friendId] || [];
            newChats[friendId] = [...currentChat, newMessage];
            return newChats;
        });

        // Simulate a reply from the friend after a short delay
        setTimeout(() => {
            const replyMessage: FriendChatMessage = {
                id: `chat_${Date.now()}_reply`,
                senderId: friendId,
                text: `You said: "${text}"`,
                timestamp: Date.now()
            };
             setFriendChats(prev => {
                const newChats = { ...prev };
                const currentChat = newChats[friendId] || [];
                newChats[friendId] = [...currentChat, replyMessage];
                return newChats;
            });
        }, 1000);
    };

    const handleGenerateNotes = useCallback(async (text: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const generated = await generateNotesFromText(text);
            setGeneratedNotes(generated);
            if (generated) {
                handleSessionComplete(10, 'notes', 2);
            }
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    }, [handleSessionComplete]);

    const handleGenerateFlashcards = useCallback(async (text: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const generated = await generateFlashcards(text);
            setFlashcards(generated);
            if (generated.length > 0) {
                handleSessionComplete(5, 'flashcards', 5);
            }
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    }, [handleSessionComplete]);

    const handleGenerateQuiz = useCallback(async (text: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const generated = await generateQuiz(text);
            setQuizQuestions(generated);
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setIsLoading(false);
        }
    }, []);
    
    const handleSendMessage = useCallback(async (message: string) => {
        setIsLoading(true);
        const userMessage: ChatMessage = { id: `msg_${Date.now()}`, role: 'user', text: message };
        setChatHistory(prev => [...prev, userMessage]);

        const historyForApi = [...chatHistory, userMessage].map(msg => ({
            role: msg.role,
            parts: [{ text: msg.text }]
        }));
        
        const currentMessageCount = historyForApi.filter(m => m.role === 'user').length;
        if (currentMessageCount === 10) {
            handleSessionComplete(0, 'chat', 0); // Grant badge
        }

        try {
            const responseText = await getAIChatResponse(historyForApi.slice(-10), message); // Send recent history
            const modelMessage: ChatMessage = { id: `msg_${Date.now()}_model`, role: 'model', text: responseText };
            setChatHistory(prev => [...prev, modelMessage]);
             
        } catch (e) {
             const errorMessage: ChatMessage = { id: `msg_${Date.now()}_error`, role: 'model', text: "Sorry, I couldn't connect to the AI. Please check your connection or API key." };
             setChatHistory(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [chatHistory, handleSessionComplete]);

    const handleLogout = () => {
        if (window.confirm("Are you sure you want to log out?")) {
            // Clear all app data from local storage
            localStorage.removeItem('focusflow-user');
            localStorage.removeItem('focusflow-friend-chats');
            localStorage.removeItem('focusflow-welcome-shown');
            localStorage.removeItem('focusflow-tasks');

            // Reload the page to reset all state and start from the beginning
            window.location.reload();
        }
    };

    const handleResetProgress = () => {
        if (window.confirm("Are you sure you want to reset all your progress? This action cannot be undone.")) {
            if (userProfile) {
                setUserProfile({
                    ...userProfile,
                    xp: 0,
                    streak: 0,
                    badges: [],
                    lastActiveDate: null,
                    sessionCount: 0,
                    studyStats: {},
                    friends: [],
                });
                setFlashcards([]);
                setQuizQuestions([]);
                setChatHistory([]);
                setFriendChats({});
                setGeneratedNotes('');
                setTasks([]);
                localStorage.removeItem('focusflow-tasks');
                setIsSettingsOpen(false);
                handleNavigate('dashboard');
                localStorage.removeItem('focusflow-friend-chats');
            }
        }
    };
    
    const handleSyncWithGoogle = () => {
        if (!userProfile) return;
        if (window.confirm("This will simulate syncing your data with a Google Account. This action cannot be undone. Proceed?")) {
            setUserProfile(prev => ({
                ...prev!,
                isSyncedWithGoogle: true,
            }));
            alert("Account synced successfully!");
            setIsSettingsOpen(false);
        }
    };


    if (apiKeyMissing) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-center p-4">
                <FocusFlowLogo className="w-16 h-16 text-purple-500 mb-4" />
                <h1 className="text-2xl font-bold text-gray-100 mb-2">API Key Not Found</h1>
                <p className="text-gray-400">Please set the `process.env.API_KEY` environment variable to use FocusFlow.</p>
            </div>
        );
    }
    
    if (showWelcome) {
        return <WelcomeView onContinue={handleContinueFromWelcome} />;
    }
    
    if (!userProfile) {
        return <OnboardingView onComplete={handleCompleteOnboarding} />;
    }
    
    const renderContent = () => {
        const viewProps = { user: userProfile, isLoading, error };
        switch(currentView) {
            case 'dashboard':
                return <DashboardView user={userProfile} onNavigate={handleNavigate} tasks={tasks} onToggleTask={handleToggleTaskStatus} onOpenAddTaskModal={() => setIsAddTaskModalOpen(true)} />;
            case 'notes':
                return <NoteGeneratorView {...viewProps} notes={generatedNotes} onGenerate={handleGenerateNotes} />;
            case 'flashcards':
                return <FlashcardView {...viewProps} flashcards={flashcards} onGenerate={handleGenerateFlashcards} />;
            case 'tracker':
                 return <TrackerView user={userProfile} onSessionComplete={(duration) => handleSessionComplete(10, 'pomodoro', duration)} />;
            case 'tasks':
                return <TasksView 
                    tasks={tasks}
                    subjects={DEFAULT_SUBJECTS}
                    onUpdateTask={handleUpdateTask}
                    onDeleteTask={handleDeleteTask}
                    onOpenAddTaskModal={() => setIsAddTaskModalOpen(true)}
                />;
            case 'profile':
                return <ProfileView user={userProfile} onSettingsClick={() => setIsSettingsOpen(true)} />;
            case 'quiz': // This was missing, let's add it back
                return <QuizView {...viewProps} questions={quizQuestions} onGenerate={handleGenerateQuiz} onQuizComplete={() => handleSessionComplete(5, 'quiz', 5)} />;
            case 'chat':
                return <ChatView {...viewProps} messages={chatHistory} onSendMessage={handleSendMessage} />;
            case 'friends':
                return <FriendsView user={userProfile} onNavigate={handleNavigate} onAddFriend={handleAddFriend} />;
            case 'friendChat':
                const friend = mockUsers.find(u => u.id === activeFriendId);
                if (friend) {
                     return <FriendChatView user={userProfile} friend={friend} messages={friendChats[friend.id] || []} onSendMessage={handleSendFriendMessage} onBack={() => handleNavigate('friends')}/>
                }
                return <FriendsView user={userProfile} onNavigate={handleNavigate} onAddFriend={handleAddFriend} />; // Fallback
            default:
                return <DashboardView user={userProfile} onNavigate={handleNavigate} tasks={tasks} onToggleTask={handleToggleTaskStatus} onOpenAddTaskModal={() => setIsAddTaskModalOpen(true)} />;
        }
    }

    return (
        <div className="flex flex-col h-screen font-sans bg-[var(--color-bg)]">
            <main className="flex-1 overflow-y-auto pb-24">
                {renderContent()}
            </main>
            <BottomNavBar activeView={currentView} onNavigate={handleNavigate} />
            <SettingsModal 
                isOpen={isSettingsOpen} 
                onClose={() => setIsSettingsOpen(false)} 
                onResetProgress={handleResetProgress}
                onLogout={handleLogout}
                onSyncWithGoogle={handleSyncWithGoogle}
                isSyncedWithGoogle={userProfile.isSyncedWithGoogle || false}
            />
            <AddTaskModal 
                isOpen={isAddTaskModalOpen}
                onClose={() => setIsAddTaskModalOpen(false)}
                onAddTask={handleAddTask}
                subjects={DEFAULT_SUBJECTS}
            />
            {aiFeedback && <AIPFeedbackModal message={aiFeedback} onClose={() => setAIFeedback(null)} />}
            {showLevelUp && levelInfo && <LevelUpAnimation level={levelInfo.level} />}
        </div>
    );
};

export default App;