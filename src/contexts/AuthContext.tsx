import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../utils/supabaseClient';
import { AuthModal } from '../components/AuthModal';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAuthOpen: boolean;
  setAuthOpen: (open: boolean) => void;
  isPro: boolean;
  credits: number;
  decrementCredits: () => Promise<void>;
  upgradeToPro: () => Promise<void>;
  updateProfile: (fullName: string) => Promise<void>;
  updateEmail: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  deleteAccount: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}


const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    // Check active sessions
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Initialize defaults if metadata is missing
  useEffect(() => {
    if (user && user.user_metadata?.credits === undefined) {
      supabase.auth.updateUser({
        data: {
          is_pro: false,
          credits: 5
        }
      }).then(({ data, error }) => {
        if (!error && data.user) {
          setUser(data.user);
        }
      });
    }
  }, [user]);

  const isPro = !!user?.user_metadata?.is_pro;
  const credits = user ? (user.user_metadata?.credits ?? (isPro ? 100 : 5)) : 0;

  const decrementCredits = async () => {
    if (!user) return;
    const currentCredits = user.user_metadata?.credits ?? (isPro ? 100 : 5);
    const newCredits = Math.max(0, currentCredits - 1);
    
    // Optimistic UI update
    setUser({
      ...user,
      user_metadata: {
        ...user.user_metadata,
        credits: newCredits
      }
    });

    const { data, error } = await supabase.auth.updateUser({
      data: {
        credits: newCredits
      }
    });
    if (error) throw error;
    if (data.user) setUser(data.user);
  };

  const upgradeToPro = async () => {
    if (!user) return;

    // Optimistic UI update
    setUser({
      ...user,
      user_metadata: {
        ...user.user_metadata,
        is_pro: true,
        credits: 100
      }
    });

    const { data, error } = await supabase.auth.updateUser({
      data: {
        is_pro: true,
        credits: 100
      }
    });
    if (error) throw error;
    if (data.user) setUser(data.user);
  };

  const updateProfile = async (fullName: string) => {
    if (!user) return;
    const { data, error } = await supabase.auth.updateUser({
      data: { full_name: fullName }
    });
    if (error) throw error;
    if (data.user) setUser(data.user);
  };

  const updateEmail = async (email: string) => {
    if (!user) return;
    const { data, error } = await supabase.auth.updateUser({ email });
    if (error) throw error;
    if (data.user) setUser(data.user);
  };

  const updatePassword = async (password: string) => {
    if (!user) return;
    const { data, error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    if (data.user) setUser(data.user);
  };

  const deleteAccount = async () => {
    if (!user) return;
    const { error } = await supabase.rpc('delete_user');
    if (error) throw error;
    await signOut();
  };

  const signInWithGoogle = async () => {

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) throw error;
  };

  const signInWithEmail = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signUpWithEmail = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        isAuthOpen,
        setAuthOpen,
        isPro,
        credits,
        decrementCredits,
        upgradeToPro,
        updateProfile,
        updateEmail,
        updatePassword,
        deleteAccount,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        signOut,

      }}
    >
      {children}
      <AuthModal isOpen={isAuthOpen} onClose={() => setAuthOpen(false)} />
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


