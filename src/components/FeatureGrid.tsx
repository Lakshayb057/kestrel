import React from 'react';
import { 
  RotateCcw, Gauge, Network, Terminal, Keyboard, 
  ArrowUpRight, GitCompare, Layers 
} from 'lucide-react';

export const FeatureGrid: React.FC = () => {
  const features = [
    {
      icon: <RotateCcw className="w-5 h-5 text-indigo-500" />,
      title: "1-Click Webhook Replay",
      description: "Re-send exact intercepted payloads with original headers directly to your local endpoint without triggering manual events in vendor test dashboards.",
      badge: "Time-Travel"
    },
    {
      icon: <GitCompare className="w-5 h-5 text-cyan-500" />,
      title: "Live Schema Drift Detection",
      description: "Attach Zod, TypeScript, or JSON schemas. Kestrel highlights field mutations, missing keys, and sudden upstream type coercions in bright red/green diffs.",
      badge: "Type Safety"
    },
    {
      icon: <Gauge className="w-5 h-5 text-amber-500" />,
      title: "Microsecond Latency Waterfall",
      description: "Isolate whether the bottleneck is DNS lookup, TLS handshake negotiation, slow database mutex locks, or large JSON deserialization.",
      badge: "Diagnostics"
    },
    {
      icon: <Network className="w-5 h-5 text-emerald-500" />,
      title: "Ephemeral Mock Endpoints",
      description: "Spin up synthetic webhook receivers in one click. Mock 500 error cascades, slow network throttling, or malformed payloads to test failure recovery.",
      badge: "Chaos Testing"
    },
    {
      icon: <Terminal className="w-5 h-5 text-violet-500" />,
      title: "Zero-Config CLI Daemon",
      description: "No Docker containers or complex YAML configs. Run `kestrel listen` and it automatically proxies TCP/HTTP traffic on localhost.",
      badge: "Developer UX"
    },
    {
      icon: <Keyboard className="w-5 h-5 text-rose-500" />,
      title: "Vim & Command Palette Ready",
      description: "Navigate traces with `j`/`k`, filter with `/`, copy cURL with `y`, and switch environments with `Cmd+K` without taking hands off the keyboard.",
      badge: "High Velocity"
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 dark:bg-violet-500/15 border border-violet-500/20 text-xs font-mono text-violet-700 dark:text-violet-300 mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Engineered for developers who hate debugging in the dark.
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Every feature is built with purpose. Zero bloated dashboards, zero unneeded animations.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div 
              key={i}
              className="p-6 rounded-2xl bg-white dark:bg-[#0c0e17] border border-slate-200 dark:border-white/10 hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-all duration-200 flex flex-col justify-between group shadow-sm hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 group-hover:scale-105 transition-transform">
                    {f.icon}
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5">
                    {f.badge}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {f.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                <span>Explore in CLI</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
