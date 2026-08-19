import React from 'react';
import { Check, ArrowRight, Zap } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 text-xs font-mono text-emerald-700 dark:text-emerald-300 mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Honest Developer Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Free forever for your local machine.
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            No credit card. No artificial limits on local requests. Only pay if you need team relay tunnels.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* TIER 1: OPEN SOURCE (FLAGSHIP) */}
          <div className="p-8 rounded-2xl bg-white dark:bg-[#0c0e17] border-2 border-indigo-600 dark:border-indigo-500 shadow-xl shadow-indigo-500/10 flex flex-col justify-between relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-bold uppercase tracking-wider font-mono">
              Most Popular / Default
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Local Core (CLI)</h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                  MIT License
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6">
                Everything you need to inspect, diff, and debug webhooks locally forever.
              </p>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white font-mono">$0</span>
                <span className="text-xs text-slate-500 font-mono">/ forever</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 border-t border-slate-100 dark:border-white/5 pt-6">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Unlimited local trace interception</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Interactive localhost web sandbox</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Zod & TypeScript schema diffing</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>10,000 circular trace SQLite storage</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Zero telemetry or cloud phone-home</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#install"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/25 transition-all"
              >
                <span>Get Started in 30 Seconds</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* TIER 2: TEAM RELAY */}
          <div className="p-8 rounded-2xl bg-white dark:bg-[#0c0e17] border border-slate-200 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Team Relay</h3>
                <span className="text-xs font-mono text-slate-400">Collaborative</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6">
                Share live webhook payloads with frontend teammates via secure encrypted links.
              </p>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white font-mono">$12</span>
                <span className="text-xs text-slate-500 font-mono">/ user / month</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 border-t border-slate-100 dark:border-white/5 pt-6">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>All Local Core features</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>End-to-end encrypted relay tunnels</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Shareable trace deep-links (7-day TTL)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Team-wide mock endpoints</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 transition-colors">
                <span>Start 14-Day Team Trial</span>
              </button>
            </div>
          </div>

          {/* TIER 3: ON-PREMISE ENTERPRISE */}
          <div className="p-8 rounded-2xl bg-white dark:bg-[#0c0e17] border border-slate-200 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Air-Gapped Enterprise</h3>
                <span className="text-xs font-mono text-slate-400">Self-Hosted</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6">
                Deploy private Kestrel relay instances inside your VPC or isolated air-gapped network.
              </p>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white font-mono">$49</span>
                <span className="text-xs text-slate-500 font-mono">/ seat / month</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 border-t border-slate-100 dark:border-white/5 pt-6">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Self-hosted VPC relay Helm chart</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>SAML SSO / Okta / Azure AD integration</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Enterprise SOC2 audit logging</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Dedicated Slack support & SLA</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 transition-colors">
                <span>Talk with Engineering</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
