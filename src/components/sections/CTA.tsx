import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from '../common/Icons';
import { Button } from '../common/Button';

interface CTAProps {
  onGetStarted: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onGetStarted }) => {
  return (
    <section className="py-14 sm:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden p-6 sm:p-10 md:p-16 bg-gradient-to-br from-[#121424] via-[#101220] to-[#0A0C16] border border-indigo-500/30 shadow-[0_20px_60px_rgba(99,102,241,0.2)]">
          {/* Internal ambient glow */}
          <div className="absolute top-0 right-0 w-48 sm:w-80 h-48 sm:h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 sm:w-80 h-48 sm:h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ready to Scale Your Audience?</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-snug">
              Turn Hours of Video Into Viral Shorts <br className="hidden sm:inline" />
              <span className="gradient-accent-text">In Just a Few Clicks</span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Join thousands of creators, podcasters, and agency editors who publish 10x more content without spending extra hours in editing software.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Button
                onClick={onGetStarted}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />}
                className="w-full sm:w-auto font-bold px-8"
              >
                Start Free Trial Now
              </Button>
            </div>

            <div className="flex items-center justify-center gap-4 sm:gap-6 pt-3 text-[11px] sm:text-xs text-slate-400 flex-wrap">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                60 free processing minutes
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Instant 9:16 export
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
