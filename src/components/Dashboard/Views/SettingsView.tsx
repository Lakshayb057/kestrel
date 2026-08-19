import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useTelemetry } from '../../../context/TelemetryContext';
import { Settings, HardDrive, EyeOff, Save, Check } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { user } = useAuth();
  const { addToast } = useTelemetry();

  const [bufferSize, setBufferSize] = useState(10000);
  const [piiPatterns, setPiiPatterns] = useState('authorization|bearer|token|secret|password|card_number|cvv');
  const [airGappedMode, setAirGappedMode] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    addToast({ title: 'Settings Saved', description: 'Engine configuration updated in local storage.', type: 'success' });
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* View Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-[#1ed760]" />
          <span>Local Engine & Workspace Settings</span>
        </h2>
        <p className="text-xs text-[#b3b3b3] mt-1">
          Configure loopback proxy storage buffers, PII masking regex, and security parameters.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* User Account Info */}
        <div className="p-6 rounded-3xl bg-[#121212] border border-[#282828] space-y-4 shadow-xl">
          <div className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Active Developer Profile
          </div>
          <div className="flex items-center gap-4">
            <img
              src={user?.avatarUrl}
              alt={user?.name}
              className="w-14 h-14 rounded-full border-2 border-[#1ed760] object-cover"
            />
            <div>
              <div className="text-base font-bold text-white">{user?.name}</div>
              <div className="text-xs text-[#b3b3b3]">{user?.email}</div>
              <div className="text-[11px] font-mono text-[#1ed760] mt-0.5">{user?.role} • {user?.organization}</div>
            </div>
          </div>
        </div>

        {/* PII & Privacy Redaction */}
        <div className="p-6 rounded-3xl bg-[#121212] border border-[#282828] space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider font-mono">
            <EyeOff className="w-4 h-4 text-[#1ed760]" />
            <span>Automated PII & Secret Redaction Regex</span>
          </div>
          <p className="text-xs text-[#b3b3b3]">
            Headers and JSON payload keys matching this regex will be automatically masked with <code>[REDACTED]</code> before writing to SQLite storage.
          </p>
          <input
            type="text"
            value={piiPatterns}
            onChange={(e) => setPiiPatterns(e.target.value)}
            className="w-full px-4 py-2.5 rounded-full bg-black border border-[#282828] text-[#1ed760] font-mono text-xs focus:outline-none focus:border-[#1ed760]"
          />
        </div>

        {/* Buffer Size */}
        <div className="p-6 rounded-3xl bg-[#121212] border border-[#282828] space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider font-mono">
              <HardDrive className="w-4 h-4 text-[#1ed760]" />
              <span>Circular Ring Buffer Limit</span>
            </div>
            <span className="text-xs font-mono font-bold text-[#1ed760]">{bufferSize.toLocaleString()} Traces</span>
          </div>
          <input
            type="range"
            min={1000}
            max={50000}
            step={1000}
            value={bufferSize}
            onChange={(e) => setBufferSize(Number(e.target.value))}
            className="w-full accent-[#1ed760] cursor-pointer"
          />
          <p className="text-xs text-[#b3b3b3]">
            Oldest traces are pruned automatically when capacity is reached. Maximum memory footprint bounded under 180MB.
          </p>
        </div>

        {/* Air-Gapped Toggle */}
        <div className="p-6 rounded-3xl bg-[#121212] border border-[#282828] flex items-center justify-between shadow-xl">
          <div>
            <div className="text-sm font-bold text-white">Strict Air-Gapped Zero-Egress Mode</div>
            <p className="text-xs text-[#b3b3b3] mt-0.5">Enforce loopback-only sockets and reject any outgoing external calls.</p>
          </div>
          <button
            type="button"
            onClick={() => setAirGappedMode(!airGappedMode)}
            className={`w-12 h-6 rounded-full p-1 transition-colors ${airGappedMode ? 'bg-[#1ed760]' : 'bg-[#282828]'}`}
          >
            <div className={`w-4 h-4 rounded-full bg-black transition-transform ${airGappedMode ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-lg shadow-[#1ed760]/20 transition-all cursor-pointer"
        >
          {saved ? <Check className="w-4 h-4 stroke-[2.5]" /> : <Save className="w-4 h-4 stroke-[2.5]" />}
          <span>{saved ? 'Saved Configuration' : 'Save Engine Settings'}</span>
        </button>

      </form>

    </div>
  );
};
