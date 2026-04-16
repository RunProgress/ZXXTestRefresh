import { create } from 'zustand'
import { supabase } from '@/lib/supabase'

interface User {
  id: string
  email: string
  name: string
  role: string
}

interface AuthState {
  user: User | null
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
  checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: false,
  error: null,

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null })
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      if (error) throw error
      if (data.user) {
        // 获取用户额外信息
        const { data: userData } = await supabase
          .from('users')
          .select('*')
          .eq('id', data.user.id)
          .single()
        
        if (userData) {
          set({ user: userData, isLoading: false })
        }
      }
    } catch (error: any) {
      set({ error: error.message, isLoading: false })
    }
  },

  register: async (email: string, password: string, name: string) => {
    set({ isLoading: true, error: null })
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name
          }
        }
      })
      if (error) throw error
      if (data.user) {
        // 创建用户记录
        const { error: createUserError } = await supabase
          .from('users')
          .insert({
            id: data.user.id,
            email,
            name,
            role: 'user'
          })
        if (createUserError) throw createUserError
        set({ 
          user: {
            id: data.user.id,
            email,
            name,
            role: 'user'
          }, 
          isLoading: false 
        })
      }
    } catch (error: any) {
      set({ error: error.message, isLoading: false })
    }
  },

  logout: async () => {
    set({ isLoading: true })
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      set({ user: null, isLoading: false })
    } catch (error: any) {
      set({ error: error.message, isLoading: false })
    }
  },

  checkAuth: async () => {
    set({ isLoading: true })
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        // 获取用户额外信息
        const { data: userData } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single()
        
        if (userData) {
          set({ user: userData, isLoading: false })
        }
      } else {
        set({ user: null, isLoading: false })
      }
    } catch (error: any) {
      set({ error: error.message, isLoading: false })
    }
  }
}))