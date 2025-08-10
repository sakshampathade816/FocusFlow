

export type AppView = 'dashboard' | 'notes' | 'flashcards' | 'tracker' | 'profile' | 'chat' | 'friends' | 'friendChat' | 'quiz' | 'tasks';

export interface UserProfile {
    id: string;
    name: string;
    avatar: string; // The chosen base avatar emoji
    xp: number;
    streak: number;
    badges: string[];
    lastActiveDate: string | null;
    sessionCount: number;
    studyStats: { [date: string]: number }; // date string "YYYY-MM-DD": minutes studied
    friends: string[]; // Array of friend user IDs
    isSyncedWithGoogle?: boolean;
    classGrade?: string;
    division?: string;
    board?: string;
    phoneNumber?: string;
    email?: string;
}

export interface Flashcard {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  question:string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface Quiz {
  topic: string;
  questions: QuizQuestion[];
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
}

export interface FriendChatMessage {
    id: string;
    senderId: string;
    text: string;
    timestamp: number;
}


export interface MotivationalQuote {
    text: string;
    author: string;
}

export type StudyTaskStatus = 'locked' | 'active' | 'completed';

export interface StudyTask {
  id:string;
  title: string;
  status: StudyTaskStatus;
  subjectId: string;
  dueDate: string;
  taskType: 'reading' | 'practice' | 'quiz' | 'exam';
}

export type StudyTaskUpdatePayload = Partial<Omit<StudyTask, 'id'>> & { id: string };


export interface Subject {
    id: string;
    name: string;
    icon: string;
    color: 'purple' | 'blue' | 'pink' | 'green';
    syllabus?: any;
}

export interface VisualizationElement {
    icon: string;
    name: string;
    description: string;
}

export interface Visualization {
    title: string;
    coreConcept: string;
    elements: VisualizationElement[];
}