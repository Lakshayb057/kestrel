import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTelemetry } from '../context/TelemetryContext';
import { X, Lock, Mail, ArrowRight, KeyRound } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, authModalMode, login, signup, loginWithDemo } = useAuth();
  const { addToast } = useTelemetry();

  const [mode, setMode] = useState<'login' | 'signup'>(authModalMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      addToast({ title: 'Missing Credentials', description: 'Please provide email and password.', type: 'warning' });
      return;
    }

    setLoading(true);
    setTimeout(async () => {
      if (mode === 'signup') {
        await signup(name || 'Engineer', email, password);
        addToast({ title: 'Welcome to Kestrel Console!', description: 'Account created with Pro Developer tier.', type: 'success' });
      } else {
        await login(email, password);
        addToast({ title: 'Authentication Successful', description: `Logged in as ${email}`, type: 'success' });
      }
      setLoading(false);
    }, 600);
  };

  const handleQuickDemo = (role: 'lead' | 'devops' | 'founder') => {
    loginWithDemo(role);
    addToast({ title: 'Demo Session Activated', description: `Switched profile to ${role.toUpperCase()} mode.`, type: 'success' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Card (Spotify Dark Elevated Card) */}
      <div className="relative w-full max-w-md rounded-3xl bg-[#121212] border border-[#282828] shadow-2xl shadow-black/90 p-6 sm:p-8 overflow-hidden">
        
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-2 bg-[#1ed760] rounded-b-full shadow-lg shadow-[#1ed760]/50" />

        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-5 right-5 p-2 rounded-full text-[#b3b3b3] hover:text-white hover:bg-[#181818] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-10 h-10 rounded-full bg-[#1ed760] flex items-center justify-center text-black mx-auto mb-3 shadow-md shadow-[#1ed760]/20 font-bold">
            <KeyRound className="w-5 h-5 stroke-[2.5]" />
          </div>
          <h3 className="text-2xl font-extrabold text-white">
            {mode === 'login' ? 'Sign in to Kestrel' : 'Create Kestrel Account'}
          </h3>
          <p className="text-xs text-[#b3b3b3] mt-1">
            Access your local proxy tunnels, traces, schemas, and anomaly rules.
          </p>
        </div>

        {/* Auth Mode Toggle Tabs */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#181818] border border-[#282828] mb-6">
          <button
            onClick={() => setMode('login')}
            className={`py-2 rounded-full text-xs font-bold transition-all ${
              mode === 'login' ? 'bg-[#1ed760] text-black shadow-sm' : 'text-[#b3b3b3] hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`py-2 rounded-full text-xs font-bold transition-all ${
              mode === 'signup' ? 'bg-[#1ed760] text-black shadow-sm' : 'text-[#b3b3b3] hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label className="block text-[11px] font-bold text-[#b3b3b3] uppercase tracking-wider mb-1 font-mono">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Vance"
                className="w-full px-4 py-2.5 rounded-full bg-[#181818] border border-[#282828] text-white text-xs placeholder-[#727272] focus:outline-none focus:border-[#1ed760] focus:ring-1 focus:ring-[#1ed760]"
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-[#b3b3b3] uppercase tracking-wider mb-1 font-mono">
              Work Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#727272] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="engineer@acdyon.dev"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#181818] border border-[#282828] text-white text-xs placeholder-[#727272] focus:outline-none focus:border-[#1ed760] focus:ring-1 focus:ring-[#1ed760]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#b3b3b3] uppercase tracking-wider mb-1 font-mono">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#727272] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#181818] border border-[#282828] text-white text-xs placeholder-[#727272] focus:outline-none focus:border-[#1ed760] focus:ring-1 focus:ring-[#1ed760]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-[1.02] shadow-lg shadow-[#1ed760]/20 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{loading ? 'Authenticating...' : mode === 'login' ? 'Sign In to Console' : 'Complete Registration'}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </form>

        {/* 1-Click Instant Demo Login Roster */}
        <div className="mt-6 pt-5 border-t border-[#282828]">
          <div className="text-[10px] font-bold font-mono text-[#727272] uppercase tracking-wider text-center mb-2.5">
            ⚡ Quick Test Roles (1-Click Instant Login)
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleQuickDemo('lead')}
              className="px-2.5 py-1.5 rounded-xl bg-[#181818] hover:bg-[#282828] border border-[#282828] hover:border-[#1ed760]/40 text-[10px] font-semibold text-white transition-all text-center"
            >
              Lead Eng
            </button>
            <button
              onClick={() => handleQuickDemo('devops')}
              className="px-2.5 py-1.5 rounded-xl bg-[#181818] hover:bg-[#282828] border border-[#282828] hover:border-[#1ed760]/40 text-[10px] font-semibold text-white transition-all text-center"
            >
              DevOps SRE
            </button>
            <button
              onClick={() => handleQuickDemo('founder')}
              className="px-2.5 py-1.5 rounded-xl bg-[#181818] hover:bg-[#282828] border border-[#282828] hover:border-[#1ed760]/40 text-[10px] font-semibold text-white transition-all text-center"
            >
              VP Eng
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
