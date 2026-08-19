import React from 'react';
import { Activity, Terminal } from 'lucide-react';

interface FooterProps {
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal }) => {
  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#07080c] text-slate-600 dark:text-slate-400 text-xs py-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center text-white">
                <Activity className="w-3.5 h-3.5" />
              </div>
              <span className="font-bold text-slate-900 dark:text-white font-mono text-sm">
                kestrel<span className="text-indigo-500">.</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Local-first telemetry, payload diffing, and webhook replay for engineers who want truth over vanity dashboards.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>All Systems Operational (0.00% Cloud Egress)</span>
            </div>
          </div>

          {/* Col 2: Product & Tools */}
          <div className="space-y-2.5">
            <h4 className="font-semibold text-slate-900 dark:text-white text-xs font-mono uppercase tracking-wider">
              Tooling
            </h4>
            <ul className="space-y-2">
              <li><a href="#workbench" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Live Workbench</a></li>
              <li><a href="#architecture" className="hover:text-indigo-600 dark:hover:text-white transition-colors">eBPF Architecture</a></li>
              <li><a href="#features" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Schema Drift Detection</a></li>
              <li><a href="#comparison" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Vs Cloud APM</a></li>
              <li><a href="#pricing" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Local Core Pricing</a></li>
            </ul>
          </div>

          {/* Col 3: Resources & Docs */}
          <div className="space-y-2.5">
            <h4 className="font-semibold text-slate-900 dark:text-white text-xs font-mono uppercase tracking-wider">
              Developers
            </h4>
            <ul className="space-y-2">
              <li><a href="#install" className="hover:text-indigo-600 dark:hover:text-white transition-colors">CLI Quickstart Guide</a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-white transition-colors">GitHub Repository</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Zod Integration Guide</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Zero-Egress Security Model</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">DECISIONS.md Architecture</a></li>
            </ul>
          </div>

          {/* Col 4: Easter Egg Prompt & Secret */}
          <div className="space-y-3 p-4 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5">
            <div className="flex items-center gap-1.5 font-mono text-slate-900 dark:text-white font-semibold">
              <Terminal className="w-3.5 h-3.5 text-indigo-500" />
              <span>Developer HUD</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Press <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-white/10 font-mono text-[10px] text-slate-800 dark:text-slate-200">~</kbd> or type the <strong>Konami Code</strong> (<code className="text-[10px] text-indigo-600 dark:text-indigo-400">↑ ↑ ↓ ↓ ← → ← → B A</code>) to trigger the secret diagnostic CRT terminal.
            </p>
            <button
              onClick={onOpenTerminal}
              className="w-full py-1.5 px-2.5 rounded-lg bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-[11px] font-mono font-medium transition-colors"
            >
              Open Terminal HUD
            </button>
          </div>

        </div>

        {/* Bottom copyright & challenge credit */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-slate-400">
          <div>
            © {new Date().getFullYear()} Kestrel Telemetry. Built for the <span className="font-semibold text-slate-700 dark:text-slate-300">Acdyon Technologies Frontend Challenge</span>.
          </div>
          <div className="flex items-center gap-4">
            <span>No fake testimonials. No vanity metrics.</span>
            <span>•</span>
            <span>100% Honest Engineering</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
