import React from 'react';
import { Check, X, Minus, Scale } from 'lucide-react';

export const HonestComparison: React.FC = () => {
  return (
    <section id="comparison" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/20 text-xs font-mono text-cyan-700 dark:text-cyan-300 mb-3">
            <Scale className="w-3.5 h-3.5" />
            <span>Honest Engineering Tradeoffs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            When you should use Kestrel (and when you shouldn't).
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            No marketing fluff. We don't replace your production APM across 200 servers. We replace the excruciating pain of local webhook and API debugging.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0c0e17] overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02]">
                  <th className="p-4 sm:p-5 font-semibold text-slate-900 dark:text-white w-2/5">Capability / Trade-off</th>
                  <th className="p-4 sm:p-5 font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20 w-1/5">
                    Kestrel Engine
                  </th>
                  <th className="p-4 sm:p-5 font-semibold text-slate-600 dark:text-slate-400 w-1/5">
                    Basic Tunnel (ngrok)
                  </th>
                  <th className="p-4 sm:p-5 font-semibold text-slate-600 dark:text-slate-400 w-1/5">
                    Cloud APM (Datadog)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-white/5 font-mono text-[12px]">
                
                <tr>
                  <td className="p-4 sm:p-5 font-sans font-medium text-slate-800 dark:text-slate-200">
                    <div>Zero Cloud Egress / Local PII Safety</div>
                    <div className="text-[11px] text-slate-500 font-normal mt-0.5">Payloads never touch external third-party infrastructure.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-600 dark:text-emerald-400 bg-indigo-50/50 dark:bg-indigo-950/20 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> 100% Local
                  </td>
                  <td className="p-4 sm:p-5 text-amber-600 dark:text-amber-400">
                    <Minus className="w-4 h-4 inline mr-1" /> Proxied on SaaS
                  </td>
                  <td className="p-4 sm:p-5 text-rose-600 dark:text-rose-400">
                    <X className="w-4 h-4 inline mr-1" /> Cloud Ingested
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-sans font-medium text-slate-800 dark:text-slate-200">
                    <div>Automated JSON Schema & Type Diffing</div>
                    <div className="text-[11px] text-slate-500 font-normal mt-0.5">Detects mutated keys and breaking type regressions instantly.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-600 dark:text-emerald-400 bg-indigo-50/50 dark:bg-indigo-950/20 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Native Zod/TS
                  </td>
                  <td className="p-4 sm:p-5 text-rose-600 dark:text-rose-400">
                    <X className="w-4 h-4 inline mr-1" /> No Schema Diff
                  </td>
                  <td className="p-4 sm:p-5 text-amber-600 dark:text-amber-400">
                    <Minus className="w-4 h-4 inline mr-1" /> Requires Custom Code
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-sans font-medium text-slate-800 dark:text-slate-200">
                    <div>1-Click Local Webhook Time-Travel Replay</div>
                    <div className="text-[11px] text-slate-500 font-normal mt-0.5">Re-fires identical request payload directly against your service.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-600 dark:text-emerald-400 bg-indigo-50/50 dark:bg-indigo-950/20 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Instant cURL/HTTP
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-600 dark:text-emerald-400">
                    <Check className="w-4 h-4 inline mr-1" /> Basic Replay
                  </td>
                  <td className="p-4 sm:p-5 text-rose-600 dark:text-rose-400">
                    <X className="w-4 h-4 inline mr-1" /> Read-only metrics
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-sans font-medium text-slate-800 dark:text-slate-200">
                    <div>Multi-Node Fleet Aggregation (500+ servers)</div>
                    <div className="text-[11px] text-slate-500 font-normal mt-0.5">Global production observability & multi-region cluster health.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-slate-400 bg-indigo-50/50 dark:bg-indigo-950/20">
                    <span className="text-[11px]">Not designed for this (Use Datadog)</span>
                  </td>
                  <td className="p-4 sm:p-5 text-rose-600 dark:text-rose-400">
                    <X className="w-4 h-4 inline mr-1" /> No
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-600 dark:text-emerald-400 font-bold">
                    <Check className="w-4 h-4 inline mr-1" /> Best in class
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-sans font-medium text-slate-800 dark:text-slate-200">
                    <div>Cost & Billing Model</div>
                    <div className="text-[11px] text-slate-500 font-normal mt-0.5">Predictable expenses with zero per-gigabyte surprise bills.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-emerald-600 dark:text-emerald-400 bg-indigo-50/50 dark:bg-indigo-950/20 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Free / $0 forever
                  </td>
                  <td className="p-4 sm:p-5 text-slate-600 dark:text-slate-300">
                    $10 - $25 / mo
                  </td>
                  <td className="p-4 sm:p-5 text-slate-600 dark:text-slate-300">
                    $65+ / host / mo
                  </td>
                </tr>

              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
