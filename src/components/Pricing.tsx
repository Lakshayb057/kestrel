import React from 'react';
import { Check, ArrowRight, Zap } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 border-t border-[#282828] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1ed760]/10 border border-[#1ed760]/30 text-xs font-mono text-[#1ed760] mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Honest Developer Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Free forever for your local machine.
          </h2>
          <p className="mt-3 text-[#b3b3b3] text-sm sm:text-base">
            No credit card. No artificial limits on local requests. Only pay if you need team relay tunnels.
          </p>
        </div>

        {/* Pricing Cards Grid (Spotify Style Deck) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* TIER 1: OPEN SOURCE (FLAGSHIP) */}
          <div className="p-8 rounded-3xl bg-[#121212] border-2 border-[#1ed760] shadow-2xl shadow-[#1ed760]/15 flex flex-col justify-between relative hover:scale-[1.02] transition-transform duration-200">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#1ed760] text-black text-[11px] font-extrabold uppercase tracking-wider font-mono">
              Most Popular / Default
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Local Core (CLI)</h3>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#1ed760]/15 text-[#1ed760] border border-[#1ed760]/30 font-bold">
                  MIT License
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#b3b3b3] mb-6">
                Everything you need to inspect, diff, and debug webhooks locally forever.
              </p>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white font-mono">$0</span>
                <span className="text-xs text-[#727272] font-mono">/ forever</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#b3b3b3] border-t border-[#282828] pt-6">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span className="text-white">Unlimited local trace interception</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span className="text-white">Interactive localhost web sandbox</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span className="text-white">Zod & TypeScript schema diffing</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span className="text-white">10,000 circular trace SQLite storage</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span className="text-white">Zero telemetry or cloud phone-home</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#install"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-black bg-[#1ed760] hover:bg-[#1fdf64] hover:scale-105 shadow-lg shadow-[#1ed760]/25 transition-all"
              >
                <span>Get Started in 30 Seconds</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </a>
            </div>
          </div>

          {/* TIER 2: TEAM RELAY */}
          <div className="p-8 rounded-3xl bg-[#121212] hover:bg-[#181818] border border-[#282828] hover:border-[#1ed760]/40 shadow-xl shadow-black/40 flex flex-col justify-between transition-all">
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Team Relay</h3>
                <span className="text-xs font-mono text-[#727272]">Collaborative</span>
              </div>
              <p className="text-xs sm:text-sm text-[#b3b3b3] mb-6">
                Share live webhook payloads with frontend teammates via secure encrypted links.
              </p>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white font-mono">$12</span>
                <span className="text-xs text-[#727272] font-mono">/ user / month</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#b3b3b3] border-t border-[#282828] pt-6">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span>All Local Core features</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span>End-to-end encrypted relay tunnels</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span>Shareable trace deep-links (7-day TTL)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span>Team-wide mock endpoints</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-white bg-[#181818] hover:bg-[#282828] border border-[#282828] hover:border-[#1ed760]/40 transition-all cursor-pointer">
                <span>Start 14-Day Team Trial</span>
              </button>
            </div>
          </div>

          {/* TIER 3: ON-PREMISE ENTERPRISE */}
          <div className="p-8 rounded-3xl bg-[#121212] hover:bg-[#181818] border border-[#282828] hover:border-[#1ed760]/40 shadow-xl shadow-black/40 flex flex-col justify-between transition-all">
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Air-Gapped Enterprise</h3>
                <span className="text-xs font-mono text-[#727272]">Self-Hosted</span>
              </div>
              <p className="text-xs sm:text-sm text-[#b3b3b3] mb-6">
                Deploy private Kestrel relay instances inside your VPC or isolated air-gapped network.
              </p>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white font-mono">$49</span>
                <span className="text-xs text-[#727272] font-mono">/ seat / month</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#b3b3b3] border-t border-[#282828] pt-6">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span>Self-hosted VPC relay Helm chart</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span>SAML SSO / Okta / Azure AD integration</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span>Enterprise SOC2 audit logging</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#1ed760] shrink-0 stroke-[2.5]" />
                  <span>Dedicated Slack support & SLA</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-white bg-[#181818] hover:bg-[#282828] border border-[#282828] hover:border-[#1ed760]/40 transition-all cursor-pointer">
                <span>Talk with Engineering</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
