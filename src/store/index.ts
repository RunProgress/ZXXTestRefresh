import { create } from 'zustand';
import { User, Course, UserProgress, Post, Achievement, Language } from '../types';
import { mockUser, mockCourses, mockProgress, mockPosts, mockAchievements } from '../utils/mockData';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  selectedLanguage: Language;
  courses: Course[];
  progress: UserProgress | null;
  posts: Post[];
  achievements: Achievement[];
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, username: string) => Promise<boolean>;
  logout: () => void;
  setLanguage: (language: Language) => void;
  updateProgress: (courseId: string, timeSpent: number) => void;
  addPost: (content: string, language: string) => void;
  likePost: (postId: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: mockUser,
  isAuthenticated: true,
  selectedLanguage: 'en',
  courses: mockCourses,
  progress: mockProgress,
  posts: mockPosts,
  achievements: mockAchievements,

  login: async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    set({ user: mockUser, isAuthenticated: true });
    return true;
  },

  register: async (email: string, password: string, username: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newUser: User = {
      id: Date.now().toString(),
      email,
      username,
      createdAt: new Date(),
    };
    set({ user: newUser, isAuthenticated: true });
    return true;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  setLanguage: (language: Language) => {
    set({ selectedLanguage: language });
  },

  updateProgress: (courseId: string, timeSpent: number) => {
    set(state => {
      if (!state.progress) return state;
      
      const today = new Date().toISOString().split('T')[0];
      const updatedDailyProgress = [...state.progress.dailyProgress];
      const todayIndex = updatedDailyProgress.findIndex(p => p.date === today);
      
      if (todayIndex >= 0) {
        updatedDailyProgress[todayIndex] = {
          ...updatedDailyProgress[todayIndex],
          timeSpent: updatedDailyProgress[todayIndex].timeSpent + timeSpent,
          modulesCompleted: updatedDailyProgress[todayIndex].modulesCompleted + 1,
        };
      } else {
        updatedDailyProgress.push({
          date: today,
          timeSpent,
          modulesCompleted: 1,
        });
      }

      const updatedCourseProgress = [...state.progress.courseProgress];
      const courseIndex = updatedCourseProgress.findIndex(p => p.courseId === courseId);
      
      if (courseIndex >= 0) {
        const newProgress = Math.min(100, updatedCourseProgress[courseIndex].progress + 5);
        updatedCourseProgress[courseIndex] = {
          ...updatedCourseProgress[courseIndex],
          progress: newProgress,
          lastStudied: new Date(),
        };
      } else {
        updatedCourseProgress.push({
          courseId,
          progress: 5,
          lastStudied: new Date(),
        });
      }

      return {
        progress: {
          ...state.progress,
          totalTimeSpent: state.progress.totalTimeSpent + timeSpent,
          vocabLearned: state.progress.vocabLearned + 10,
          dailyProgress: updatedDailyProgress,
          courseProgress: updatedCourseProgress,
        },
      };
    });
  },

  addPost: (content: string, language: string) => {
    set(state => {
      if (!state.user) return state;
      
      const newPost: Post = {
        id: Date.now().toString(),
        userId: state.user.id,
        user: state.user,
        content,
        language,
        likes: 0,
        comments: [],
        createdAt: new Date(),
      };
      
      return { posts: [newPost, ...state.posts] };
    });
  },

  likePost: (postId: string) => {
    set(state => ({
      posts: state.posts.map(post => 
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      ),
    }));
  },
}));
