import React from 'react';
import { Activity, Terminal } from 'lucide-react';

interface FooterProps {
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal }) => {
  return (
    <footer className="border-t border-[#282828] bg-black text-[#b3b3b3] text-xs py-14 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#1ed760] flex items-center justify-center text-black shadow-md shadow-[#1ed760]/20">
                <Activity className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="font-bold text-white font-mono text-base">
                kestrel<span className="text-[#1ed760]">.</span>
              </span>
            </div>
            <p className="text-xs text-[#b3b3b3] leading-relaxed">
              Local-first telemetry, payload diffing, and webhook replay for engineers who want truth over vanity dashboards.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#1ed760]">
              <span className="w-2 h-2 rounded-full bg-[#1ed760] animate-pulse" />
              <span>All Systems Operational (0.00% Cloud Egress)</span>
            </div>
          </div>

          {/* Col 2: Product & Tools */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs font-mono uppercase tracking-wider">
              Tooling
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#workbench" className="hover:text-[#1ed760] transition-colors">Live Workbench</a></li>
              <li><a href="#architecture" className="hover:text-[#1ed760] transition-colors">eBPF Architecture</a></li>
              <li><a href="#features" className="hover:text-[#1ed760] transition-colors">Schema Drift Detection</a></li>
              <li><a href="#comparison" className="hover:text-[#1ed760] transition-colors">Vs Cloud APM</a></li>
              <li><a href="#pricing" className="hover:text-[#1ed760] transition-colors">Local Core Pricing</a></li>
            </ul>
          </div>

          {/* Col 3: Resources & Docs */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs font-mono uppercase tracking-wider">
              Developers
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#install" className="hover:text-[#1ed760] transition-colors">CLI Quickstart Guide</a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#1ed760] transition-colors">GitHub Repository</a></li>
              <li><a href="#" className="hover:text-[#1ed760] transition-colors">Zod Integration Guide</a></li>
              <li><a href="#" className="hover:text-[#1ed760] transition-colors">Zero-Egress Security Model</a></li>
              <li><a href="#" className="hover:text-[#1ed760] transition-colors">DECISIONS.md Architecture</a></li>
            </ul>
          </div>

          {/* Col 4: Easter Egg Prompt & Secret */}
          <div className="space-y-3 p-5 rounded-3xl bg-[#121212] border border-[#282828] hover:border-[#1ed760]/30 transition-all">
            <div className="flex items-center gap-2 font-mono text-white font-bold">
              <Terminal className="w-4 h-4 text-[#1ed760]" />
              <span>Developer HUD</span>
            </div>
            <p className="text-[11px] text-[#b3b3b3] leading-relaxed">
              Press <kbd className="px-1.5 py-0.5 rounded-full bg-[#181818] border border-[#282828] font-mono text-[10px] text-[#1ed760]">~</kbd> or type the <strong>Konami Code</strong> (<code className="text-[10px] text-[#1ed760]">↑ ↑ ↓ ↓ ← → ← → B A</code>) to trigger the secret diagnostic CRT terminal.
            </p>
            <button
              onClick={onOpenTerminal}
              className="w-full py-2 px-3 rounded-full bg-[#1ed760]/10 hover:bg-[#1ed760]/20 text-[#1ed760] border border-[#1ed760]/30 text-xs font-mono font-bold transition-all cursor-pointer"
            >
              Open Terminal HUD
            </button>
          </div>

        </div>

        {/* Bottom copyright & challenge credit */}
        <div className="pt-8 border-t border-[#282828] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#727272]">
          <div>
            © {new Date().getFullYear()} Kestrel Telemetry. Built for the <span className="font-semibold text-[#b3b3b3]">Acdyon Technologies Frontend Challenge</span>.
          </div>
          <div className="flex items-center gap-4">
            <span>Spotify Dark Black & Neon Green Edition</span>
            <span>•</span>
            <span className="text-[#1ed760]">100% Honest Engineering</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
