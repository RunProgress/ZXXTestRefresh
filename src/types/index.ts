export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  createdAt: Date;
}

export type Language = 'en' | 'ja' | 'ko';
export type Level = 'beginner' | 'elementary' | 'intermediate' | 'advanced';
export type ModuleType = 'vocabulary' | 'grammar' | 'speaking' | 'listening';

export interface Course {
  id: string;
  title: string;
  language: Language;
  level: Level;
  description: string;
  lessonsCount: number;
  thumbnail: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  type: ModuleType;
  order: number;
  content: any;
}

export interface DailyProgress {
  date: string;
  timeSpent: number;
  modulesCompleted: number;
}

export interface CourseProgress {
  courseId: string;
  progress: number;
  lastStudied: Date;
}

export interface UserProgress {
  userId: string;
  totalTimeSpent: number;
  streakDays: number;
  coursesCompleted: number;
  vocabLearned: number;
  dailyProgress: DailyProgress[];
  courseProgress: CourseProgress[];
}

export interface Comment {
  id: string;
  userId: string;
  user: User;
  content: string;
  createdAt: Date;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  language: string;
  likes: number;
  comments: Comment[];
  createdAt: Date;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}
