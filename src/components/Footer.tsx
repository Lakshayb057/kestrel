import React from 'react';
import { Activity, Terminal } from 'lucide-react';

interface FooterProps {
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal }) => {
  return (
    <footer className="border-t border-[#222222] bg-black text-[#a1a1aa] text-xs py-14 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#181818] border border-[#2e2e2e] flex items-center justify-center text-[#1ed760]">
                <Activity className="w-4 h-4" />
              </div>
              <span className="font-bold text-white font-mono text-sm">
                kestrel<span className="text-[#1ed760]">.</span>
              </span>
            </div>
            <p className="text-xs text-[#a1a1aa] leading-relaxed">
              Local-first telemetry, payload diffing, and webhook replay for engineers who value precision over vanity metrics.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#1ed760]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1ed760]" />
              <span>Local Loopback Active (0% Cloud Egress)</span>
            </div>
          </div>

          {/* Col 2: Product & Tools */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white text-xs font-mono uppercase tracking-wider">
              Tooling
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#workbench" className="hover:text-white transition-colors">Live Workbench</a></li>
              <li><a href="#architecture" className="hover:text-white transition-colors">eBPF Architecture</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Schema Drift Detection</a></li>
              <li><a href="#comparison" className="hover:text-white transition-colors">Trade-offs Matrix</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing & OSS Core</a></li>
            </ul>
          </div>

          {/* Col 3: Resources & Docs */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white text-xs font-mono uppercase tracking-wider">
              Developers
            </h4>
            <ul className="space-y-2.5">
              <li><a href="#install" className="hover:text-white transition-colors">CLI Quickstart Guide</a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub Repository</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Zod Integration Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Zero-Egress Security Model</a></li>
              <li><a href="#" className="hover:text-white transition-colors">DECISIONS.md Architecture</a></li>
            </ul>
          </div>

          {/* Col 4: Easter Egg Prompt & Secret */}
          <div className="space-y-3 p-4 rounded-xl bg-[#101010] border border-[#222222] hover:border-[#333333] transition-colors">
            <div className="flex items-center gap-2 font-mono text-white font-bold text-xs">
              <Terminal className="w-3.5 h-3.5 text-[#1ed760]" />
              <span>Developer HUD</span>
            </div>
            <p className="text-[11px] text-[#71717a] leading-relaxed">
              Press <kbd className="px-1.5 py-0.5 rounded bg-[#181818] border border-[#2a2a2a] font-mono text-[10px] text-white">~</kbd> or type the <strong>Konami Code</strong> (<code className="text-[10px] text-[#1ed760]">↑ ↑ ↓ ↓ ← → ← → B A</code>) to trigger the secret diagnostic CRT terminal.
            </p>
            <button
              onClick={onOpenTerminal}
              className="w-full py-1.5 px-3 rounded-lg bg-[#181818] hover:bg-[#222222] text-[#1ed760] border border-[#2a2a2a] text-xs font-mono font-medium transition-colors cursor-pointer"
            >
              Open Terminal HUD
            </button>
          </div>

        </div>

        {/* Bottom copyright & challenge credit */}
        <div className="pt-8 border-t border-[#222222] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#71717a]">
          <div>
            © {new Date().getFullYear()} Kestrel Telemetry. Built for the <span className="font-semibold text-white">Acdyon Technologies Frontend Challenge</span>.
          </div>
          <div className="flex items-center gap-3">
            <span>Spotify Dark Black & Neon Green</span>
            <span>•</span>
            <span className="text-[#1ed760]">No Fake Social Proof</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
