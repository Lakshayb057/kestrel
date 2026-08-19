import React from 'react';
import { 
  RotateCcw, Gauge, Network, Terminal, Keyboard, 
  ArrowUpRight, GitCompare, Layers 
} from 'lucide-react';

export const FeatureGrid: React.FC = () => {
  const features = [
    {
      icon: <RotateCcw className="w-5 h-5 text-[#1ed760]" />,
      title: "1-Click Webhook Replay",
      description: "Re-send exact intercepted payloads with original headers directly to your local endpoint without triggering manual events in vendor test dashboards.",
      badge: "Time-Travel"
    },
    {
      icon: <GitCompare className="w-5 h-5 text-[#1ed760]" />,
      title: "Live Schema Drift Detection",
      description: "Attach Zod, TypeScript, or JSON schemas. Kestrel highlights field mutations, missing keys, and sudden upstream type coercions in bright red/green diffs.",
      badge: "Type Safety"
    },
    {
      icon: <Gauge className="w-5 h-5 text-[#1ed760]" />,
      title: "Microsecond Latency Waterfall",
      description: "Isolate whether the bottleneck is DNS lookup, TLS handshake negotiation, slow database mutex locks, or large JSON deserialization.",
      badge: "Diagnostics"
    },
    {
      icon: <Network className="w-5 h-5 text-[#1ed760]" />,
      title: "Ephemeral Mock Endpoints",
      description: "Spin up synthetic webhook receivers in one click. Mock 500 error cascades, slow network throttling, or malformed payloads to test failure recovery.",
      badge: "Chaos Testing"
    },
    {
      icon: <Terminal className="w-5 h-5 text-[#1ed760]" />,
      title: "Zero-Config CLI Daemon",
      description: "No Docker containers or complex YAML configs. Run `kestrel listen` and it automatically proxies TCP/HTTP traffic on localhost.",
      badge: "Developer UX"
    },
    {
      icon: <Keyboard className="w-5 h-5 text-[#1ed760]" />,
      title: "Vim & Command Palette Ready",
      description: "Navigate traces with `j`/`k`, filter with `/`, copy cURL with `y`, and switch environments with `Cmd+K` without taking hands off the keyboard.",
      badge: "High Velocity"
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 border-t border-[#282828] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1ed760]/10 border border-[#1ed760]/30 text-xs font-mono text-[#1ed760] mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Engineered for developers who hate debugging in the dark.
          </h2>
          <p className="mt-3 text-[#b3b3b3] text-sm sm:text-base">
            Every feature is built with purpose. Zero bloated dashboards, zero unneeded animations.
          </p>
        </div>

        {/* Feature Cards Grid (Spotify Style Tile Deck) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div 
              key={i}
              className="p-6 rounded-3xl bg-[#121212] hover:bg-[#181818] border border-[#282828] hover:border-[#1ed760]/40 transition-all duration-200 flex flex-col justify-between group shadow-lg shadow-black/40 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-full bg-[#181818] border border-[#282828] group-hover:bg-[#1ed760]/15 group-hover:border-[#1ed760]/40 transition-all">
                    {f.icon}
                  </div>
                  <span className="text-[11px] font-mono font-bold px-3 py-0.5 rounded-full bg-[#181818] text-[#1ed760] border border-[#282828]">
                    {f.badge}
                  </span>
                </div>
                <h3 className="font-bold text-white text-lg group-hover:text-[#1ed760] transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#b3b3b3] mt-2 leading-relaxed">
                  {f.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#282828] flex items-center gap-1.5 text-xs font-bold text-[#1ed760] group-hover:translate-x-1 transition-transform">
                <span>Explore in CLI</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
