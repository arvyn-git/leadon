import { create } from 'zustand'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import type { User, Session } from '@supabase/supabase-js'

interface AuthState {
    user: User | null
    session: Session | null
    loading: boolean
    initialized: boolean
    signUp: (email: string, password: string, fullName: string, companyName: string) => Promise<{ error: string | null }>
    signIn: (email: string, password: string) => Promise<{ error: string | null }>
    signInWithGoogle: () => Promise<void>
    signOut: () => Promise<void>
    initialize: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    session: null,
    loading: false,
    initialized: false,

    initialize: async () => {
        if (!isSupabaseConfigured) {
            // Supabase not configured — skip auth initialization, allow app to render
            set({ initialized: true })
            return
        }
        try {
            const { data: { session } } = await supabase.auth.getSession()
            set({ session, user: session?.user ?? null, initialized: true })

            supabase.auth.onAuthStateChange((_event, session) => {
                set({ session, user: session?.user ?? null })
            })
        } catch {
            set({ initialized: true })
        }
    },

    signUp: async (email, password, fullName, companyName) => {
        set({ loading: true })

        // 1. Create Auth User
        const { data, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { full_name: fullName, company_name: companyName },
            },
        })

        if (authError) {
            set({ loading: false })
            return { error: authError.message }
        }

        if (data.user) {
            // 2. Create Public Profile Record
            const { error: profileError } = await supabase
                .from('profiles')
                .insert({
                    id: data.user.id,
                    full_name: fullName,
                    company_name: companyName
                })

            if (profileError) {
                console.error('Error creating profile:', profileError)
                // We don't block registration if profile fails, but it's good to log
            }
        }

        set({ loading: false })
        return { error: null }
    },

    signIn: async (email, password) => {
        set({ loading: true })
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        set({ loading: false })
        return { error: error?.message ?? null }
    },

    signInWithGoogle: async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: `${window.location.origin}/auth/callback` },
        })
    },

    signOut: async () => {
        await supabase.auth.signOut()
        set({ user: null, session: null })
    },
}))
