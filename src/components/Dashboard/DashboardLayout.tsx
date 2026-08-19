import React from 'react';
import { useTelemetry } from '../../context/TelemetryContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Activity, Radio, FileDiff, Bell, Key, Settings, 
  ArrowLeft, Search, Terminal, LogOut 
} from 'lucide-react';
import { TracesView } from './Views/TracesView';
import { TunnelsView } from './Views/TunnelsView';
import { SchemasView } from './Views/SchemasView';
import { AlertsView } from './Views/AlertsView';
import { ApiKeysView } from './Views/ApiKeysView';
import { SettingsView } from './Views/SettingsView';
import { DashboardTab } from '../../types/dashboard';

interface DashboardLayoutProps {
  onBackToHome: () => void;
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  onBackToHome,
  onOpenCommandPalette,
  onOpenTerminal,
}) => {
  const { activeTab, setActiveTab, traces, tunnels, alerts } = useTelemetry();
  const { user, logout } = useAuth();

  const triggeredAlertsCount = alerts.filter(a => a.status === 'triggered').length;
  const onlineTunnelsCount = tunnels.filter(t => t.status === 'online').length;

  const navItems: { id: DashboardTab; label: string; icon: React.ReactNode; badge?: string | number }[] = [
    { id: 'traces', label: 'Live Traces', icon: <Activity className="w-4 h-4" />, badge: traces.length },
    { id: 'tunnels', label: 'Tunnels & Forwarding', icon: <Radio className="w-4 h-4" />, badge: `${onlineTunnelsCount} Live` },
    { id: 'schemas', label: 'Schema Registry', icon: <FileDiff className="w-4 h-4" /> },
    { id: 'alerts', label: 'Anomaly Alerts', icon: <Bell className="w-4 h-4" />, badge: triggeredAlertsCount > 0 ? triggeredAlertsCount : undefined },
    { id: 'keys', label: 'CLI & API Tokens', icon: <Key className="w-4 h-4" /> },
    { id: 'settings', label: 'Engine Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col lg:flex-row">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-[#282828] bg-[#0c0c0c] flex flex-col justify-between p-4 shrink-0">
        
        <div className="space-y-6">
          
          {/* Logo & Back to Marketing Home */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#1ed760] flex items-center justify-center text-black shadow-md shadow-[#1ed760]/20 font-bold">
                <Activity className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div>
                <div className="font-extrabold text-white font-mono text-sm leading-none">
                  kestrel<span className="text-[#1ed760]">.</span>
                </div>
                <div className="text-[10px] font-mono text-[#71717a] mt-0.5">Localhost Proxy</div>
              </div>
            </div>

            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#181818] hover:bg-[#282828] text-[10px] font-bold text-[#b3b3b3] hover:text-white transition-colors cursor-pointer"
              title="Return to Public Landing Page"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Landing</span>
            </button>
          </div>

          {/* Quick Search / Cmd+K Trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-full bg-[#181818] hover:bg-[#242424] border border-[#282828] text-xs text-[#b3b3b3] hover:text-white transition-colors group cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#1ed760]" />
              <span>Search / Command</span>
            </div>
            <kbd className="px-2 py-0.5 rounded-full bg-black border border-[#282828] font-mono text-[10px] text-[#727272]">
              ⌘K
            </kbd>
          </button>

          {/* Nav Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1ed760] text-black shadow-md shadow-[#1ed760]/20'
                      : 'text-[#b3b3b3] hover:bg-[#181818] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-black' : 'text-[#1ed760]'}>{item.icon}</span>
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-black text-[#1ed760]'
                        : item.id === 'alerts'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-[#181818] text-[#1ed760] border border-[#282828]'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Profile & Footer Actions */}
        <div className="pt-4 border-t border-[#282828] space-y-3">
          
          <div className="p-3 rounded-2xl bg-[#141414] border border-[#282828] flex items-center justify-between">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <img
                src={user?.avatarUrl}
                alt={user?.name}
                className="w-8 h-8 rounded-full border border-[#1ed760] object-cover shrink-0"
              />
              <div className="overflow-hidden">
                <div className="text-xs font-bold text-white truncate">{user?.name}</div>
                <div className="text-[10px] text-[#1ed760] font-mono truncate">{user?.role}</div>
              </div>
            </div>

            <button
              onClick={logout}
              className="p-1.5 rounded-full hover:bg-black text-[#727272] hover:text-rose-400 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[#727272]">
            <button
              onClick={onOpenTerminal}
              className="hover:text-[#1ed760] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Terminal className="w-3 h-3" />
              <span>HUD (~)</span>
            </button>
            <span className="flex items-center gap-1 text-[#1ed760]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1ed760] animate-pulse" />
              <span>0% Egress</span>
            </span>
          </div>

        </div>

      </aside>

      {/* MAIN VIEW CONTENT AREA */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-h-screen">
        {activeTab === 'traces' && <TracesView />}
        {activeTab === 'tunnels' && <TunnelsView />}
        {activeTab === 'schemas' && <SchemasView />}
        {activeTab === 'alerts' && <AlertsView />}
        {activeTab === 'keys' && <ApiKeysView />}
        {activeTab === 'settings' && <SettingsView />}
      </main>

    </div>
  );
};
