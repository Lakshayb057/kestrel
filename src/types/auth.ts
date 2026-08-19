export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl: string;
  organization: string;
  plan: 'free' | 'pro' | 'enterprise';
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
}
