import React, { useState, useEffect } from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import { useAuth } from '../context/AuthContext';
import { 
  Search, Terminal, Radio, FileDiff, Bell, Key, Sparkles, 
  RotateCcw, UserCheck 
} from 'lucide-react';
import { DashboardTab } from '../types/dashboard';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: DashboardTab) => void;
  onOpenTerminal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
  onOpenTerminal
}) => {
  const [query, setQuery] = useState('');
  const { dispatchSimulatedWebhook, clearTraces } = useTelemetry();
  const { user, loginWithDemo } = useAuth();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'tab-traces',
      icon: <Terminal className="w-4 h-4 text-[#1ed760]" />,
      title: 'Navigate to Traces Workbench',
      category: 'Navigation',
      run: () => onNavigateTab('traces')
    },
    {
      id: 'tab-tunnels',
      icon: <Radio className="w-4 h-4 text-[#1ed760]" />,
      title: 'Manage Webhook Tunnels & Forwarding',
      category: 'Navigation',
      run: () => onNavigateTab('tunnels')
    },
    {
      id: 'tab-schemas',
      icon: <FileDiff className="w-4 h-4 text-[#1ed760]" />,
      title: 'View Schema Registry & Zod Validator',
      category: 'Navigation',
      run: () => onNavigateTab('schemas')
    },
    {
      id: 'tab-alerts',
      icon: <Bell className="w-4 h-4 text-[#1ed760]" />,
      title: 'Configure Anomaly & Latency Alerts',
      category: 'Navigation',
      run: () => onNavigateTab('alerts')
    },
    {
      id: 'tab-keys',
      icon: <Key className="w-4 h-4 text-[#1ed760]" />,
      title: 'Generate CLI & API Tokens',
      category: 'Navigation',
      run: () => onNavigateTab('keys')
    },
    {
      id: 'act-sim-stripe',
      icon: <Sparkles className="w-4 h-4 text-emerald-400" />,
      title: 'Dispatch Synthetic GitHub Webhook',
      category: 'Actions',
      run: () => dispatchSimulatedWebhook('github')
    },
    {
      id: 'act-sim-resend',
      icon: <Sparkles className="w-4 h-4 text-cyan-400" />,
      title: 'Dispatch Synthetic Resend Email Event',
      category: 'Actions',
      run: () => dispatchSimulatedWebhook('resend')
    },
    {
      id: 'act-clear',
      icon: <RotateCcw className="w-4 h-4 text-rose-400" />,
      title: 'Clear Local Ring Buffer Traces',
      category: 'Actions',
      run: () => clearTraces()
    },
    {
      id: 'act-easter-egg',
      icon: <Terminal className="w-4 h-4 text-amber-400" />,
      title: 'Launch Retro CRT Diagnostics HUD (~)',
      category: 'Bonus',
      run: () => onOpenTerminal()
    },
    {
      id: 'act-switch-devops',
      icon: <UserCheck className="w-4 h-4 text-[#1ed760]" />,
      title: 'Switch Profile to DevOps Principal SRE',
      category: 'Account',
      run: () => loginWithDemo('devops')
    }
  ];

  const filtered = actions.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) || 
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="relative w-full max-w-xl rounded-3xl bg-[#121212] border border-[#282828] shadow-2xl shadow-black/90 overflow-hidden">
        
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#282828] bg-[#181818]/80">
          <Search className="w-4 h-4 text-[#1ed760] mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, route, or search..."
            className="flex-1 bg-transparent text-white text-xs placeholder-[#727272] focus:outline-none font-sans"
            autoFocus
          />
          <kbd className="px-2 py-0.5 rounded-full bg-black/60 border border-[#282828] font-mono text-[10px] text-[#727272]">
            ESC
          </kbd>
        </div>

        {/* Action Items List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-[#282828]/40">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#727272]">No commands matched your query.</div>
          ) : (
            filtered.map((action) => (
              <button
                key={action.id}
                onClick={() => {
                  action.run();
                  onClose();
                }}
                className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-[#181818] text-left transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-black/60 border border-[#282828] group-hover:border-[#1ed760]/40 transition-colors">
                    {action.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#1ed760] transition-colors">
                      {action.title}
                    </div>
                    <div className="text-[10px] text-[#727272] font-mono">{action.category}</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#727272] group-hover:text-white transition-colors">
                  Jump ↵
                </span>
              </button>
            ))
          )}
        </div>

        {/* Bottom Shortcut Footer */}
        <div className="px-4 py-2.5 bg-[#0a0a0a] border-t border-[#282828] flex items-center justify-between text-[11px] font-mono text-[#727272]">
          <span>Logged in as: <strong className="text-white">{user?.name || 'Guest'}</strong></span>
          <span>Press <code className="text-[#1ed760]">↑ ↓</code> to navigate</span>
        </div>

      </div>
    </div>
  );
};
