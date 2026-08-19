import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthState } from '../types/auth';

interface AuthContextType extends AuthState {
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'signup';
  openAuthModal: (mode?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  login: (email: string, pass: string) => Promise<boolean>;
  signup: (name: string, email: string, pass: string) => Promise<boolean>;
  loginWithDemo: (role?: 'lead' | 'devops' | 'founder') => void;
  logout: () => void;
}

const DEFAULT_DEMO_USER: User = {
  id: 'usr_acdyon_9921',
  name: 'Alex Vance',
  email: 'alex.vance@acdyon.dev',
  role: 'Lead Systems Engineer',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256',
  organization: 'Acdyon Technologies Engineering',
  plan: 'pro',
  createdAt: '2026-01-15'
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kestrel_auth_user');
      if (saved) {
        try {
          const user = JSON.parse(saved);
          return { user, isAuthenticated: true, token: 'kst_live_token_981a2b' };
        } catch {
          // fallback
        }
      }
    }
    // Default demo session for immediate software testability
    return {
      user: DEFAULT_DEMO_USER,
      isAuthenticated: true,
      token: 'kst_live_token_981a2b'
    };
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    if (authState.user) {
      localStorage.setItem('kestrel_auth_user', JSON.stringify(authState.user));
    } else {
      localStorage.removeItem('kestrel_auth_user');
    }
  }, [authState.user]);

  const openAuthModal = (mode: 'login' | 'signup' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const login = async (email: string): Promise<boolean> => {
    const user: User = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name: email.split('@')[0].replace('.', ' ').replace(/^./, str => str.toUpperCase()),
      email,
      role: 'Staff Engineer',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=256&h=256',
      organization: 'Acdyon Core Org',
      plan: 'pro',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setAuthState({ user, isAuthenticated: true, token: 'kst_live_' + Date.now() });
    setIsAuthModalOpen(false);
    return true;
  };

  const signup = async (name: string, email: string): Promise<boolean> => {
    const user: User = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      name,
      email,
      role: 'Backend Architect',
      avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=256&h=256',
      organization: 'Acdyon Core Org',
      plan: 'free',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setAuthState({ user, isAuthenticated: true, token: 'kst_live_' + Date.now() });
    setIsAuthModalOpen(false);
    return true;
  };

  const loginWithDemo = (role: 'lead' | 'devops' | 'founder' = 'lead') => {
    let demoUser: User = DEFAULT_DEMO_USER;
    if (role === 'devops') {
      demoUser = {
        id: 'usr_devops_441',
        name: 'Jordan Rivera',
        email: 'jordan@acdyon.dev',
        role: 'Principal SRE & Infrastructure',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256&h=256',
        organization: 'Acdyon Infrastructure Team',
        plan: 'enterprise',
        createdAt: '2026-02-01'
      };
    } else if (role === 'founder') {
      demoUser = {
        id: 'usr_founder_001',
        name: 'Elena Rostova',
        email: 'elena@acdyon.dev',
        role: 'VP of Engineering',
        avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=256&h=256',
        organization: 'Acdyon Technologies',
        plan: 'enterprise',
        createdAt: '2025-11-20'
      };
    }
    setAuthState({ user: demoUser, isAuthenticated: true, token: 'kst_live_token_demo' });
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false, token: null });
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        signup,
        loginWithDemo,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
