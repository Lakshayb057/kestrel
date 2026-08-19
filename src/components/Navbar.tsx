import React, { useState } from 'react';
import { Terminal, Sun, Moon, Menu, X, ArrowUpRight, Activity, Search, LayoutDashboard } from 'lucide-react';
import { Theme } from '../hooks/useTheme';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
  onOpenTerminal: () => void;
  onOpenDashboard: () => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  theme, 
  toggleTheme, 
  onOpenTerminal,
  onOpenDashboard,
  onOpenCommandPalette,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, openAuthModal } = useAuth();

  return (
    <nav className="sticky top-0 z-40 w-full backdrop-blur-xl bg-black/90 border-b border-[#222222] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-[#181818] border border-[#2e2e2e] group-hover:border-[#1ed760]/60 transition-colors duration-200 flex items-center justify-center">
                <Activity className="w-4 h-4 text-[#1ed760]" />
              </div>
              <div className="flex items-baseline">
                <span className="text-base font-bold tracking-tight text-white font-mono">
                  kestrel<span className="text-[#1ed760]">.</span>
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7 text-xs font-medium text-[#a1a1aa]">
            <a href="#workbench" className="hover:text-white transition-colors">
              Workbench
            </a>
            <a href="#architecture" className="hover:text-white transition-colors">
              Architecture
            </a>
            <a href="#features" className="hover:text-white transition-colors">
              Capabilities
            </a>
            <a href="#comparison" className="hover:text-white transition-colors">
              Trade-offs
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
          </div>

          {/* Right Action Icons & CTA */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Command Palette Trigger */}
            <button
              onClick={onOpenCommandPalette}
              title="Search / Command Palette (⌘K)"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono text-[#a1a1aa] hover:text-white bg-[#141414] hover:bg-[#1f1f1f] border border-[#2a2a2a] hover:border-[#383838] transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#a1a1aa]" />
              <span>⌘K</span>
            </button>

            {/* Terminal Shortcut Button */}
            <button
              onClick={onOpenTerminal}
              title="Open Debug Terminal (or press ~)"
              className="p-2 rounded-lg text-[#a1a1aa] hover:text-white bg-[#141414] hover:bg-[#1f1f1f] border border-[#2a2a2a] hover:border-[#383838] transition-all cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-lg text-[#a1a1aa] hover:text-white bg-[#141414] hover:bg-[#1f1f1f] border border-[#2a2a2a] hover:border-[#383838] transition-all cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#1ed760]" />}
            </button>

            {/* Auth / App Console Switcher Button */}
            {isAuthenticated ? (
              <button
                onClick={onOpenDashboard}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-black bg-[#1ed760] hover:bg-[#1fdf64] shadow-sm active:scale-[0.98] transition-all cursor-pointer"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Console</span>
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#181818] hover:bg-[#222222] border border-[#2e2e2e] hover:border-[#3a3a3a] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Sign In</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}

          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenDashboard}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-black bg-[#1ed760]"
            >
              Console
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#a1a1aa] hover:text-white bg-[#141414] border border-[#2a2a2a]"
              aria-label="Open navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#222222] bg-black/95 backdrop-blur-2xl px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col space-y-1.5 text-sm font-medium text-[#a1a1aa]">
            <a
              href="#workbench"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-[#141414] hover:text-white"
            >
              Workbench
            </a>
            <a
              href="#architecture"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-[#141414] hover:text-white"
            >
              Architecture
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-[#141414] hover:text-white"
            >
              Capabilities
            </a>
            <a
              href="#comparison"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-[#141414] hover:text-white"
            >
              Trade-offs
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-[#141414] hover:text-white"
            >
              Pricing
            </a>
          </div>

          <div className="pt-3 border-t border-[#222222] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDashboard();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold text-black bg-[#1ed760]"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Launch App Console</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-mono text-[#a1a1aa] bg-[#141414] border border-[#2a2a2a]"
            >
              <Terminal className="w-3.5 h-3.5 text-[#1ed760]" />
              <span>Launch Terminal HUD (~)</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
