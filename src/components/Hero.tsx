import React, { useState } from 'react';
import { Copy, Check, ArrowRight, Shield, Zap, Database, Lock } from 'lucide-react';

export const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const installCmd = 'npm install -g @kestrel/cli && kestrel listen 8080';

  const handleCopy = () => {
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden">
      {/* Background Spotify Neon Green ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-[#1ed760]/20 via-[#1db954]/10 to-transparent blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Release Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1ed760]/10 border border-[#1ed760]/30 text-xs font-mono text-[#1ed760] mb-6 shadow-sm shadow-[#1ed760]/10">
          <span className="w-2 h-2 rounded-full bg-[#1ed760] animate-ping" />
          <span>Kestrel Engine 1.4: Zero-Egress Webhook Diffing</span>
        </div>

        {/* Main Value Prop Headline with Spotify Gradient */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.12]">
          Inspect every webhook & API payload{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#1ed760] to-[#1db954]">
            before it breaks production.
          </span>
        </h1>

        {/* Honest Subtitle */}
        <p className="mt-6 text-base sm:text-lg text-[#b3b3b3] max-w-2xl mx-auto leading-relaxed">
          The local-first telemetry workbench for backend engineers. Replay drops, validate payload schemas, and debug race conditions on your machine with <strong className="text-white">zero cloud egress</strong> and zero credit cards.
        </p>

        {/* Interactive CLI Install Bar + Spotify Styled CTAs */}
        <div id="install" className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-xl mx-auto">
          
          {/* 1-Click Copy Terminal Command */}
          <div className="w-full sm:w-auto flex-1 flex items-center justify-between gap-3 px-4 py-3 rounded-full bg-[#121212] border border-[#282828] hover:border-[#1ed760]/40 text-[#b3b3b3] font-mono text-xs shadow-xl shadow-black/40 backdrop-blur-md transition-all">
            <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap pl-1">
              <span className="text-[#1ed760] select-none font-bold">$</span>
              <span className="text-white">{installCmd}</span>
            </div>
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-full hover:bg-[#282828] text-[#b3b3b3] hover:text-[#1ed760] transition-colors cursor-pointer"
              title="Copy install command"
            >
              {copied ? <Check className="w-4 h-4 text-[#1ed760]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Spotify Green Pill CTA */}
          <a
            href="#workbench"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-lg shadow-[#1ed760]/25 active:scale-95 transition-all whitespace-nowrap"
          >
            <span>Live Interactive Demo</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </a>
        </div>

        {/* Honest Technical Reality Metrics Bar (Spotify Dark Cards) */}
        <div className="mt-14 pt-8 border-t border-[#282828] grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          
          <div className="p-4 rounded-2xl bg-[#121212] hover:bg-[#181818] border border-[#282828] hover:border-[#1ed760]/30 transition-all group">
            <div className="flex items-center gap-2 text-[#1ed760] mb-1.5">
              <Zap className="w-4 h-4" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#b3b3b3]">Latency</span>
            </div>
            <div className="text-xl font-bold text-white font-mono group-hover:text-[#1ed760] transition-colors">&lt; 0.8 ms</div>
            <p className="text-[11px] text-[#b3b3b3] mt-1">Local proxy loopback overhead</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#121212] hover:bg-[#181818] border border-[#282828] hover:border-[#1ed760]/30 transition-all group">
            <div className="flex items-center gap-2 text-[#1ed760] mb-1.5">
              <Lock className="w-4 h-4" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#b3b3b3]">Privacy</span>
            </div>
            <div className="text-xl font-bold text-white font-mono group-hover:text-[#1ed760] transition-colors">0 KB Sent</div>
            <p className="text-[11px] text-[#b3b3b3] mt-1">All payloads remain on localhost</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#121212] hover:bg-[#181818] border border-[#282828] hover:border-[#1ed760]/30 transition-all group">
            <div className="flex items-center gap-2 text-[#1ed760] mb-1.5">
              <Database className="w-4 h-4" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#b3b3b3]">Storage</span>
            </div>
            <div className="text-xl font-bold text-white font-mono group-hover:text-[#1ed760] transition-colors">SQLite Ring</div>
            <p className="text-[11px] text-[#b3b3b3] mt-1">Auto-pruned 10k trace buffer</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#121212] hover:bg-[#181818] border border-[#282828] hover:border-[#1ed760]/30 transition-all group">
            <div className="flex items-center gap-2 text-[#1ed760] mb-1.5">
              <Shield className="w-4 h-4" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#b3b3b3]">License</span>
            </div>
            <div className="text-xl font-bold text-white font-mono group-hover:text-[#1ed760] transition-colors">MIT Open Source</div>
            <p className="text-[11px] text-[#b3b3b3] mt-1">Audit every single line of code</p>
          </div>

        </div>

      </div>
    </section>
  );
};
