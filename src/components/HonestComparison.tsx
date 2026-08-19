import React from 'react';
import { Check, X, Minus, Scale } from 'lucide-react';

export const HonestComparison: React.FC = () => {
  return (
    <section id="comparison" className="py-16 md:py-24 border-t border-[#282828] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1ed760]/10 border border-[#1ed760]/30 text-xs font-mono text-[#1ed760] mb-3">
            <Scale className="w-3.5 h-3.5" />
            <span>Honest Engineering Tradeoffs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            When you should use Kestrel (and when you shouldn't).
          </h2>
          <p className="mt-3 text-[#b3b3b3] text-sm sm:text-base">
            No marketing fluff. We don't replace your production APM across 200 servers. We replace the excruciating pain of local webhook and API debugging.
          </p>
        </div>

        {/* Comparison Table Container */}
        <div className="rounded-3xl border border-[#282828] bg-[#121212] overflow-hidden shadow-2xl shadow-black/80">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#282828] bg-[#181818]">
                  <th className="p-4 sm:p-5 font-bold text-white w-2/5">Capability / Trade-off</th>
                  <th className="p-4 sm:p-5 font-bold text-[#1ed760] bg-[#1ed760]/10 w-1/5">
                    Kestrel Engine
                  </th>
                  <th className="p-4 sm:p-5 font-semibold text-[#b3b3b3] w-1/5">
                    Basic Tunnel (ngrok)
                  </th>
                  <th className="p-4 sm:p-5 font-semibold text-[#b3b3b3] w-1/5">
                    Cloud APM (Datadog)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#282828] font-mono text-[12px]">
                
                <tr>
                  <td className="p-4 sm:p-5 font-sans font-semibold text-white">
                    <div>Zero Cloud Egress / Local PII Safety</div>
                    <div className="text-[11px] text-[#727272] font-normal mt-0.5">Payloads never touch external third-party infrastructure.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-[#1ed760] bg-[#1ed760]/10 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4 stroke-[2.5]" /> 100% Local
                  </td>
                  <td className="p-4 sm:p-5 text-amber-400">
                    <Minus className="w-4 h-4 inline mr-1" /> Proxied on SaaS
                  </td>
                  <td className="p-4 sm:p-5 text-rose-400">
                    <X className="w-4 h-4 inline mr-1" /> Cloud Ingested
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-sans font-semibold text-white">
                    <div>Automated JSON Schema & Type Diffing</div>
                    <div className="text-[11px] text-[#727272] font-normal mt-0.5">Detects mutated keys and breaking type regressions instantly.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-[#1ed760] bg-[#1ed760]/10 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4 stroke-[2.5]" /> Native Zod/TS
                  </td>
                  <td className="p-4 sm:p-5 text-rose-400">
                    <X className="w-4 h-4 inline mr-1" /> No Schema Diff
                  </td>
                  <td className="p-4 sm:p-5 text-amber-400">
                    <Minus className="w-4 h-4 inline mr-1" /> Requires Custom Code
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-sans font-semibold text-white">
                    <div>1-Click Local Webhook Time-Travel Replay</div>
                    <div className="text-[11px] text-[#727272] font-normal mt-0.5">Re-fires identical request payload directly against your service.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-[#1ed760] bg-[#1ed760]/10 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4 stroke-[2.5]" /> Instant cURL/HTTP
                  </td>
                  <td className="p-4 sm:p-5 text-[#1ed760]">
                    <Check className="w-4 h-4 inline mr-1" /> Basic Replay
                  </td>
                  <td className="p-4 sm:p-5 text-rose-400">
                    <X className="w-4 h-4 inline mr-1" /> Read-only metrics
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-sans font-semibold text-white">
                    <div>Multi-Node Fleet Aggregation (500+ servers)</div>
                    <div className="text-[11px] text-[#727272] font-normal mt-0.5">Global production observability & multi-region cluster health.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-[#727272] bg-[#1ed760]/10">
                    <span className="text-[11px]">Not designed for this (Use Datadog)</span>
                  </td>
                  <td className="p-4 sm:p-5 text-rose-400">
                    <X className="w-4 h-4 inline mr-1" /> No
                  </td>
                  <td className="p-4 sm:p-5 text-[#1ed760] font-bold">
                    <Check className="w-4 h-4 inline mr-1 stroke-[2.5]" /> Best in class
                  </td>
                </tr>

                <tr>
                  <td className="p-4 sm:p-5 font-sans font-semibold text-white">
                    <div>Cost & Billing Model</div>
                    <div className="text-[11px] text-[#727272] font-normal mt-0.5">Predictable expenses with zero per-gigabyte surprise bills.</div>
                  </td>
                  <td className="p-4 sm:p-5 text-[#1ed760] bg-[#1ed760]/10 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4 stroke-[2.5]" /> Free / $0 forever
                  </td>
                  <td className="p-4 sm:p-5 text-[#b3b3b3]">
                    $10 - $25 / mo
                  </td>
                  <td className="p-4 sm:p-5 text-[#b3b3b3]">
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
