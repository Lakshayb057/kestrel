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
    <nav className="sticky top-0 z-40 w-full backdrop-blur-xl bg-black/85 border-b border-[#282828] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo & Version Badge */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-full bg-[#1ed760] p-[2px] shadow-lg shadow-[#1ed760]/20 group-hover:scale-110 transition-transform duration-200 flex items-center justify-center">
                <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                  <Activity className="w-4 h-4 text-[#1ed760]" />
                </div>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-extrabold tracking-tight text-white font-mono">
                  kestrel<span className="text-[#1ed760]">.</span>
                </span>
              </div>
            </a>

            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1ed760]/10 border border-[#1ed760]/30 text-[11px] font-mono font-medium text-[#1ed760]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1ed760] animate-pulse" />
              <span>v1.4.2 Engine Live</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#b3b3b3]">
            <a href="#workbench" className="hover:text-[#1ed760] hover:scale-105 transition-all">
              Workbench
            </a>
            <a href="#architecture" className="hover:text-[#1ed760] hover:scale-105 transition-all">
              Architecture
            </a>
            <a href="#features" className="hover:text-[#1ed760] hover:scale-105 transition-all">
              Capabilities
            </a>
            <a href="#comparison" className="hover:text-[#1ed760] hover:scale-105 transition-all">
              Vs Cloud APM
            </a>
            <a href="#pricing" className="hover:text-[#1ed760] hover:scale-105 transition-all">
              Pricing
            </a>
          </div>

          {/* Right Action Icons & CTA */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Command Palette Trigger */}
            <button
              onClick={onOpenCommandPalette}
              title="Search / Command Palette (⌘K)"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono text-[#b3b3b3] hover:text-white bg-[#181818] hover:bg-[#282828] border border-[#282828] hover:border-[#1ed760]/40 transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#1ed760]" />
              <span>⌘K</span>
            </button>

            {/* Terminal Shortcut Button */}
            <button
              onClick={onOpenTerminal}
              title="Open Debug Terminal (or press ~)"
              className="p-2 rounded-full text-[#b3b3b3] hover:text-white bg-[#181818] hover:bg-[#282828] border border-[#282828] hover:border-[#1ed760]/40 transition-all cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-full text-[#b3b3b3] hover:text-[#1ed760] bg-[#181818] hover:bg-[#282828] border border-[#282828] hover:border-[#1ed760]/40 transition-all cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[#1ed760]" /> : <Moon className="w-4 h-4 text-[#1ed760]" />}
            </button>

            {/* Auth / App Console Switcher Button */}
            {isAuthenticated ? (
              <button
                onClick={onOpenDashboard}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-md shadow-[#1ed760]/20 active:scale-95 transition-all cursor-pointer"
              >
                <LayoutDashboard className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Launch Console</span>
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-[#181818] hover:bg-[#282828] border border-[#282828] hover:border-[#1ed760]/40 active:scale-95 transition-all cursor-pointer"
              >
                <span>Sign In</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            )}

          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenDashboard}
              className="px-3 py-1.5 rounded-full text-xs font-bold text-black bg-[#1ed760]"
            >
              Console
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-[#b3b3b3] hover:text-white bg-[#181818] border border-[#282828]"
              aria-label="Open navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#1ed760]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#282828] bg-black/95 backdrop-blur-2xl px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col space-y-2 text-sm font-semibold text-[#b3b3b3]">
            <a
              href="#workbench"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-[#181818] hover:text-[#1ed760]"
            >
              Workbench
            </a>
            <a
              href="#architecture"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-[#181818] hover:text-[#1ed760]"
            >
              Architecture
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-[#181818] hover:text-[#1ed760]"
            >
              Capabilities
            </a>
            <a
              href="#comparison"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-[#181818] hover:text-[#1ed760]"
            >
              Vs Cloud APM
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-[#181818] hover:text-[#1ed760]"
            >
              Pricing
            </a>
          </div>

          <div className="pt-3 border-t border-[#282828] flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDashboard();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-black bg-[#1ed760]"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Launch App Console</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-full text-xs font-mono text-[#b3b3b3] bg-[#181818] border border-[#282828]"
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
