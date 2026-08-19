import React, { useState } from 'react';
import { useTelemetry } from '../../../context/TelemetryContext';
import { Key, Plus, Copy, Check, Trash2, Terminal } from 'lucide-react';

export const ApiKeysView: React.FC = () => {
  const { apiKeys, createApiKey, revokeApiKey, addToast } = useTelemetry();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [name, setName] = useState('');
  const [permission, setPermission] = useState<'read-only' | 'read-write' | 'admin'>('admin');
  const [newlyCreatedKey, setNewlyCreatedKey] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    const raw = createApiKey(name, permission);
    setNewlyCreatedKey(raw);
    setName('');
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addToast({ title: 'Copied to Clipboard', type: 'info' });
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Key className="w-6 h-6 text-[#1ed760]" />
            <span>CLI & API Tokens</span>
          </h2>
          <p className="text-xs text-[#b3b3b3] mt-1">
            Authenticate your local terminal daemon and CI/CD automated test pipelines.
          </p>
        </div>

        <button
          onClick={() => {
            setNewlyCreatedKey(null);
            setShowCreateModal(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-md shadow-[#1ed760]/20 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Generate New Key</span>
        </button>
      </div>

      {/* CLI Quick Login Snippet */}
      <div className="p-6 rounded-3xl bg-[#121212] border border-[#282828] space-y-3 shadow-xl">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1ed760]">
          <Terminal className="w-4 h-4" />
          <span>CLI Authenticate Command</span>
        </div>
        <div className="p-3.5 rounded-2xl bg-black border border-[#282828] flex items-center justify-between gap-3 text-xs font-mono">
          <span className="text-[#b3b3b3] truncate">
            <span className="text-[#1ed760]">$</span> kestrel auth login --key {apiKeys[0]?.keyMasked || 'kst_live_...'}
          </span>
          <button
            onClick={() => handleCopy('cli-cmd', `kestrel auth login --key ${apiKeys[0]?.keyMasked || 'kst_live_...'}`)}
            className="px-3 py-1 rounded-full bg-[#181818] hover:bg-[#282828] text-white hover:text-[#1ed760] text-xs font-bold transition-all cursor-pointer"
          >
            {copiedId === 'cli-cmd' ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Keys List */}
      <div className="rounded-3xl border border-[#282828] bg-[#121212] overflow-hidden shadow-xl">
        <div className="p-5 border-b border-[#282828] bg-[#181818]/60 text-xs font-bold text-white uppercase tracking-wider font-mono">
          Active Access Tokens ({apiKeys.length})
        </div>

        <div className="divide-y divide-[#282828]">
          {apiKeys.map((key) => (
            <div key={key.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#181818]/50 transition-colors">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">{key.name}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black text-[#1ed760] border border-[#282828] font-bold uppercase">
                    {key.permissions}
                  </span>
                </div>
                <div className="text-xs font-mono text-[#727272] mt-1">
                  {key.keyMasked} • Created {key.createdAt} • Last used {key.lastUsed}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(key.id, key.rawKey || key.keyMasked)}
                  className="px-3 py-1.5 rounded-full bg-[#181818] hover:bg-[#282828] text-white text-xs font-mono font-bold border border-[#282828] transition-all cursor-pointer"
                >
                  {copiedId === key.id ? <Check className="w-3.5 h-3.5 text-[#1ed760]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => revokeApiKey(key.id)}
                  className="p-2 rounded-full text-[#727272] hover:text-rose-400 hover:bg-black transition-colors cursor-pointer"
                  title="Revoke Key"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal: Generate Key */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl bg-[#121212] border border-[#282828] shadow-2xl space-y-4">
            <h3 className="text-xl font-bold text-white">Generate API Token</h3>

            {newlyCreatedKey ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#1ed760]/10 border border-[#1ed760]/30 text-[#1ed760] text-xs">
                  <div className="font-bold text-white mb-1">Make sure to copy your key now!</div>
                  <p className="text-[#b3b3b3]">You will not be able to see it again.</p>
                </div>

                <div className="p-3 rounded-2xl bg-black border border-[#282828] text-xs font-mono text-[#1ed760] break-all">
                  {newlyCreatedKey}
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(newlyCreatedKey);
                    setShowCreateModal(false);
                    setNewlyCreatedKey(null);
                  }}
                  className="w-full py-3 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] cursor-pointer"
                >
                  Copy & Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-white mb-1">Key Description / Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Local Terminal Daemon"
                    required
                    className="w-full px-4 py-2.5 rounded-full bg-[#181818] border border-[#282828] text-white text-xs focus:outline-none focus:border-[#1ed760]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-white mb-1">Permission Tier</label>
                  <select
                    value={permission}
                    onChange={(e) => setPermission(e.target.value as any)}
                    className="w-full px-4 py-2.5 rounded-full bg-[#181818] border border-[#282828] text-white text-xs focus:outline-none focus:border-[#1ed760]"
                  >
                    <option value="admin">Admin (Full Control)</option>
                    <option value="read-write">Read & Write (Traces + Tunnels)</option>
                    <option value="read-only">Read-Only (Metrics Only)</option>
                  </select>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded-full text-xs font-bold text-[#b3b3b3] hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] cursor-pointer"
                  >
                    Create Key
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
