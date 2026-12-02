import React, { useState } from 'react';
import { Check, Sparkles, Info } from '../common/Icons';
import { pricingPlans } from '../../data/pricing';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  return (
    <section id="pricing" className="py-16 sm:py-24 relative overflow-hidden bg-[#07080D]">
      {/* Background glow behind highlighted card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-[600px] h-72 sm:h-[600px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3 sm:space-y-4">
          <Badge variant="amber" size="md">
            Sample Placeholder Plans
          </Badge>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-snug">
            Simple, Transparent Pricing For <br className="hidden sm:inline" />
            <span className="gradient-accent-text">Every Video Creator</span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            Choose a plan that fits your production volume. Upgrade, downgrade, or cancel anytime.
          </p>

          {/* Explicit Placeholder Notice banner */}
          <div className="inline-flex items-start sm:items-center text-left sm:text-center gap-2 p-3 sm:px-4 sm:py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium max-w-2xl mx-auto">
            <Info className="w-4 h-4 shrink-0 text-amber-400 mt-0.5 sm:mt-0" />
            <span className="leading-relaxed">
              <strong>Note:</strong> Sample plans shown for demonstration purposes. Real payment checkout will be connected in future development phases.
            </span>
          </div>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="flex items-center justify-center mb-10 sm:mb-14 px-2">
          <div className="flex items-center p-1 sm:p-1.5 rounded-2xl bg-[#111320] border border-white/10 shadow-lg max-w-full">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3 min-[360px]:px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer min-h-[38px] touch-manipulation whitespace-nowrap ${
                billingCycle === 'monthly'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 min-[360px]:px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer min-h-[38px] touch-manipulation whitespace-nowrap ${
                billingCycle === 'annual'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual</span>
              <span className="text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold border border-emerald-500/30">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {pricingPlans.map((plan) => {
            const price = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-[#111424] border-2 border-indigo-500/80 shadow-[0_0_40px_rgba(99,102,241,0.25)] lg:-translate-y-2'
                    : 'bg-[#0D0F1A] border border-white/10 hover:border-white/20'
                }`}
              >
                {/* Popular Pill */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-white shadow-lg border border-indigo-300/40 whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{plan.name}</h3>
                    <span className="text-[9px] sm:text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/10 uppercase font-semibold">
                      Sample Tier
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 mb-5 sm:mb-6 leading-relaxed">
                    {plan.tagline}
                  </p>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-5 sm:mb-6 pb-5 sm:pb-6 border-b border-white/5 flex-wrap">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                      ${price}
                    </span>
                    <span className="text-slate-400 text-xs sm:text-sm font-medium">
                      / month
                    </span>
                    {billingCycle === 'annual' && price > 0 && (
                      <span className="text-xs text-indigo-400 font-medium ml-1">
                        (billed annually)
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
                    <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-300">
                      What's Included:
                    </div>
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-300">
                        <div className="w-4 h-4 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5 text-indigo-400">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-2">
                  <Button
                    onClick={() => onSelectPlan(plan.name)}
                    variant={plan.ctaVariant}
                    size="lg"
                    className="w-full font-bold"
                  >
                    {plan.ctaText}
                  </Button>
                  <p className="text-[10px] sm:text-[11px] text-center text-slate-500 mt-2">
                    Placeholder plan • No real charges applied
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise & Custom Requirements footnote */}
        <div className="mt-8 sm:mt-12 p-4 sm:p-6 rounded-2xl bg-white/3 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-white">
                Need enterprise volume, custom AI fine-tuning, or high-throughput API access?
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                Contact our solutions engineering team for bespoke compute setups and dedicated GPU clusters.
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onSelectPlan('Enterprise Custom')}
            className="w-full sm:w-auto"
          >
            Inquire for Enterprise
          </Button>
        </div>
      </div>
    </section>
  );
};
