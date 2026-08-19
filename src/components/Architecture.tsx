import React from 'react';
import { Cpu, HardDrive, Lock, EyeOff, Radio, Terminal, Server } from 'lucide-react';

export const Architecture: React.FC = () => {
  return (
    <section id="architecture" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 text-xs font-mono text-indigo-700 dark:text-indigo-300 mb-3">
            <Server className="w-3.5 h-3.5" />
            <span>Under The Hood</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Architecture built for zero-trust local privacy.
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Most telemetry tools route unredacted customer payloads through remote cloud clusters. Kestrel runs entirely on your loopback device.
          </p>
        </div>

        {/* Visual Pipeline Architecture Diagram */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white/70 dark:bg-[#0c0e17] border border-slate-200 dark:border-white/10 shadow-xl mb-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            
            {/* Step 1 */}
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-mono text-xs font-bold mb-3">
                  01
                </div>
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white">Inbound Webhook / API</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Third-party webhooks (Stripe, Slack, Shopify) or internal microservices hit your local tunnel or port.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <Radio className="w-3.5 h-3.5 text-indigo-500" />
                <span>Port 8080 / ngrok tunnel</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 dark:bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 font-mono text-xs font-bold mb-3">
                  02
                </div>
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white">eBPF Loopback Interceptor</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Kernel-level socket tapping with &lt;0.8ms proxy overhead. Zero modifications to your application code.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <Cpu className="w-3.5 h-3.5 text-cyan-500" />
                <span>Zero-copy kernel tap</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400 font-mono text-xs font-bold mb-3">
                  03
                </div>
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white">Local SQLite Ring Buffer</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Automatic regex sanitization strips Bearer tokens & credit cards, saving traces in a circular 10k buffer.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <HardDrive className="w-3.5 h-3.5 text-amber-500" />
                <span>~/.kestrel/traces.db</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold mb-3">
                  04
                </div>
                <h3 className="font-semibold text-sm text-slate-900 dark:text-white">Developer UI & CLI</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Stream updates over local WebSockets at 60 FPS. Replay failed webhooks with a single click.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <Terminal className="w-3.5 h-3.5 text-emerald-500" />
                <span>ws://127.0.0.1:4173</span>
              </div>
            </div>

          </div>
        </div>

        {/* Deep Dive Security & Privacy Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0c0e17] border border-slate-200 dark:border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">No External Egress by Default</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Kestrel makes zero background telemetry calls, telemetry pings, or analytics phone-homes. If your machine is disconnected from Wi-Fi, 100% of Kestrel keeps working flawlessly.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0c0e17] border border-slate-200 dark:border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <EyeOff className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Automated PII & Secret Redaction</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Configurable regex masks headers like <code>Authorization</code>, <code>X-Api-Key</code>, and sensitive JSON payload properties before writing to SQLite storage.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0c0e17] border border-slate-200 dark:border-white/10 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <HardDrive className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Predictable Memory Footprint</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Bounded 10,000 trace circular queue ensures Kestrel never consumes more than 150MB of RAM, even when debugging high-volume load tests.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
