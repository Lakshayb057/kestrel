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
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-500/15 via-cyan-500/10 to-transparent blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Release Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 text-xs font-mono text-indigo-700 dark:text-indigo-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
          <span>Announcing Kestrel Engine 1.4: Zero-Egress Webhook Diffing</span>
        </div>

        {/* Main Value Prop Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-[1.15]">
          Inspect every webhook & API payload{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-400">
            before it breaks production.
          </span>
        </h1>

        {/* Honest Subtitle */}
        <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          The local-first telemetry workbench for backend engineers. Replay drops, validate payload schemas, and debug race conditions on your machine with <strong>zero cloud egress</strong> and zero credit cards.
        </p>

        {/* Interactive CLI Install Bar + CTAs */}
        <div id="install" className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-xl mx-auto">
          
          {/* 1-Click Copy Terminal Command */}
          <div className="w-full sm:w-auto flex-1 flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-black/80 border border-slate-700 dark:border-white/15 text-slate-200 font-mono text-xs shadow-lg shadow-black/5 backdrop-blur-sm">
            <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
              <span className="text-cyan-400 select-none">$</span>
              <span className="text-slate-100">{installCmd}</span>
            </div>
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              title="Copy install command"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Jump to Interactive Workbench CTA */}
          <a
            href="#workbench"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/25 active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <span>Live Interactive Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Honest Technical Reality Metrics Bar (No fake "99.999% Fortune 500" claims) */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          
          <div className="p-3.5 rounded-xl bg-white/60 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 mb-1">
              <Zap className="w-4 h-4" />
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Latency</span>
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white font-mono">&lt; 0.8 ms</div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Local proxy loopback overhead</p>
          </div>

          <div className="p-3.5 rounded-xl bg-white/60 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-1">
              <Lock className="w-4 h-4" />
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Privacy</span>
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white font-mono">0 KB Sent</div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">All payloads remain on localhost</p>
          </div>

          <div className="p-3.5 rounded-xl bg-white/60 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
            <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 mb-1">
              <Database className="w-4 h-4" />
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Storage</span>
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white font-mono">SQLite Ring</div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Auto-pruned 10k trace buffer</p>
          </div>

          <div className="p-3.5 rounded-xl bg-white/60 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 mb-1">
              <Shield className="w-4 h-4" />
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">License</span>
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white font-mono">MIT Open Source</div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Audit every single line of code</p>
          </div>

        </div>

      </div>
    </section>
  );
};
