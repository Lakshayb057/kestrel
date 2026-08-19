import React, { useState } from 'react';
import { useTelemetry } from '../../../context/TelemetryContext';
import { Radio, Plus, Copy, Check, Power, Trash2 } from 'lucide-react';

export const TunnelsView: React.FC = () => {
  const { tunnels, createTunnel, toggleTunnelStatus, deleteTunnel, addToast } = useTelemetry();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [name, setName] = useState('');
  const [port, setPort] = useState(8080);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    createTunnel(name, Number(port));
    setName('');
    setShowCreateModal(false);
  };

  const handleCopyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    addToast({ title: 'Tunnel URL Copied', description: url, type: 'info' });
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Radio className="w-6 h-6 text-[#1ed760]" />
            <span>Webhook Tunnels & Forwarding</span>
          </h2>
          <p className="text-xs text-[#b3b3b3] mt-1">
            Expose local dev ports to public third-party webhook dispatchers with end-to-end encryption.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-md shadow-[#1ed760]/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>New Local Tunnel</span>
        </button>
      </div>

      {/* Tunnels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tunnels.map((tunnel) => (
          <div
            key={tunnel.id}
            className="p-6 rounded-3xl bg-[#121212] hover:bg-[#181818] border border-[#282828] hover:border-[#1ed760]/40 transition-all flex flex-col justify-between shadow-xl shadow-black/60 group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${tunnel.status === 'online' ? 'bg-[#1ed760] animate-pulse' : 'bg-[#727272]'}`} />
                  <span className="text-xs font-mono font-bold uppercase text-white">
                    {tunnel.status}
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#181818] text-[#1ed760] border border-[#282828]">
                  {tunnel.protocol}
                </span>
              </div>

              <h3 className="font-bold text-white text-base group-hover:text-[#1ed760] transition-colors">
                {tunnel.name}
              </h3>

              {/* Public URL Box */}
              <div className="mt-4 p-3 rounded-2xl bg-black border border-[#282828] flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-[#1ed760] truncate">
                  {tunnel.publicUrl}
                </span>
                <button
                  onClick={() => handleCopyUrl(tunnel.id, tunnel.publicUrl)}
                  className="p-1 text-[#727272] hover:text-white transition-colors cursor-pointer"
                  title="Copy public URL"
                >
                  {copiedId === tunnel.id ? <Check className="w-3.5 h-3.5 text-[#1ed760]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Target Port Mapping */}
              <div className="mt-3 flex items-center justify-between text-xs text-[#b3b3b3] font-mono">
                <span>Target:</span>
                <span className="text-white font-bold">localhost:{tunnel.targetPort}</span>
              </div>

              <div className="mt-2 flex items-center justify-between text-xs text-[#b3b3b3] font-mono">
                <span>Requests:</span>
                <span className="text-white font-bold">{tunnel.requestsCount} reqs</span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="mt-6 pt-4 border-t border-[#282828] flex items-center justify-between">
              <button
                onClick={() => toggleTunnelStatus(tunnel.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                  tunnel.status === 'online'
                    ? 'bg-rose-500/10 text-rose-400 hover:bg-rose-500/20'
                    : 'bg-[#1ed760]/10 text-[#1ed760] hover:bg-[#1ed760]/20'
                }`}
              >
                <Power className="w-3 h-3" />
                <span>{tunnel.status === 'online' ? 'Disconnect' : 'Connect'}</span>
              </button>

              <button
                onClick={() => deleteTunnel(tunnel.id)}
                className="p-1.5 rounded-full text-[#727272] hover:text-rose-400 hover:bg-black transition-colors cursor-pointer"
                title="Delete tunnel"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Create Tunnel */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl bg-[#121212] border border-[#282828] shadow-2xl space-y-4">
            <h3 className="text-xl font-bold text-white">Create New Proxy Tunnel</h3>
            <p className="text-xs text-[#b3b3b3]">
              Assign an isolated subdomain and route traffic to your local server.
            </p>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-white mb-1">Tunnel Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Stripe Webhook Sandbox"
                  required
                  className="w-full px-4 py-2.5 rounded-full bg-[#181818] border border-[#282828] text-white text-xs placeholder-[#727272] focus:outline-none focus:border-[#1ed760]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-white mb-1">Local Port Number</label>
                <input
                  type="number"
                  value={port}
                  onChange={(e) => setPort(Number(e.target.value))}
                  placeholder="8080"
                  required
                  className="w-full px-4 py-2.5 rounded-full bg-[#181818] border border-[#282828] text-white text-xs placeholder-[#727272] focus:outline-none focus:border-[#1ed760]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-[#b3b3b3] hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] cursor-pointer"
                >
                  Launch Tunnel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
