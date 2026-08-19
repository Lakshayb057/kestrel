import React, { useState } from 'react';
import { Copy, Check, ArrowRight, Zap, Database, Lock, Terminal } from 'lucide-react';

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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Subtle, restrained tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141414] border border-[#2a2a2a] text-xs font-mono text-[#a1a1aa] mb-6">
          <Terminal className="w-3.5 h-3.5 text-[#1ed760]" />
          <span>Local-First Network & Payload Telemetry</span>
        </div>

        {/* Main Value Prop Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.12]">
          Inspect every webhook payload{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#1ed760] to-[#1db954]">
            before it breaks downstream services.
          </span>
        </h1>

        {/* Honest, direct copy written like an engineer */}
        <p className="mt-5 text-base text-[#a1a1aa] max-w-2xl mx-auto leading-relaxed">
          The lightweight telemetry proxy for backend engineers. Replay failed deliveries, catch silent schema drifts, and isolate network latency without sending customer PII to cloud APM clusters.
        </p>

        {/* CLI Install Bar + CTAs */}
        <div id="install" className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto">
          
          {/* 1-Click Copy Terminal Command */}
          <div className="w-full sm:w-auto flex-1 flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#121212] border border-[#2a2a2a] hover:border-[#383838] text-[#a1a1aa] font-mono text-xs shadow-md transition-all">
            <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap pl-0.5">
              <span className="text-[#1ed760] select-none">$</span>
              <span className="text-white">{installCmd}</span>
            </div>
            <button
              onClick={handleCopy}
              className="p-1 rounded hover:bg-[#202020] text-[#a1a1aa] hover:text-white transition-colors cursor-pointer"
              title="Copy install command"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#1ed760]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Jump to Interactive Workbench CTA */}
          <a
            href="#workbench"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-black bg-[#1ed760] hover:bg-[#1fdf64] shadow-sm active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <span>Explore Workbench</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Technical Baseline Metrics */}
        <div className="mt-14 pt-8 border-t border-[#222222] grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-4xl mx-auto text-left">
          
          <div className="p-4 rounded-xl bg-[#101010] border border-[#222222] hover:border-[#333333] transition-colors">
            <div className="flex items-center gap-2 text-[#71717a] mb-1.5">
              <Zap className="w-3.5 h-3.5 text-[#1ed760]" />
              <span className="text-[11px] font-mono font-medium uppercase tracking-wider">Proxy Latency</span>
            </div>
            <div className="text-lg font-bold text-white font-mono">&lt; 0.8 ms</div>
            <p className="text-[11px] text-[#71717a] mt-0.5">Loopback socket overhead</p>
          </div>

          <div className="p-4 rounded-xl bg-[#101010] border border-[#222222] hover:border-[#333333] transition-colors">
            <div className="flex items-center gap-2 text-[#71717a] mb-1.5">
              <Lock className="w-3.5 h-3.5 text-[#1ed760]" />
              <span className="text-[11px] font-mono font-medium uppercase tracking-wider">Cloud Egress</span>
            </div>
            <div className="text-lg font-bold text-white font-mono">0 KB Outbound</div>
            <p className="text-[11px] text-[#71717a] mt-0.5">All payloads remain local</p>
          </div>

          <div className="p-4 rounded-xl bg-[#101010] border border-[#222222] hover:border-[#333333] transition-colors">
            <div className="flex items-center gap-2 text-[#71717a] mb-1.5">
              <Database className="w-3.5 h-3.5 text-[#1ed760]" />
              <span className="text-[11px] font-mono font-medium uppercase tracking-wider">Local Storage</span>
            </div>
            <div className="text-lg font-bold text-white font-mono">SQLite Ring</div>
            <p className="text-[11px] text-[#71717a] mt-0.5">Bounded 10k circular buffer</p>
          </div>

          <div className="p-4 rounded-xl bg-[#101010] border border-[#222222] hover:border-[#333333] transition-colors">
            <div className="flex items-center gap-2 text-[#71717a] mb-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#1ed760]" />
              <span className="text-[11px] font-mono font-medium uppercase tracking-wider">Open Core</span>
            </div>
            <div className="text-lg font-bold text-white font-mono">MIT License</div>
            <p className="text-[11px] text-[#71717a] mt-0.5">Audit every single line of code</p>
          </div>

        </div>

      </div>
    </section>
  );
};
