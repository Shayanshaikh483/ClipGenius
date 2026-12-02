import React from 'react';
import { Link, Cpu, Sparkles, Rocket, CheckCircle } from '../common/Icons';
import { howItWorksSteps } from '../../data/howItWorks';
import { Badge } from '../common/Badge';

export const HowItWorks: React.FC = () => {
  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Link':
        return <Link className="w-5 h-5 text-indigo-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-purple-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-400" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5 text-emerald-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="how-it-works" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <Badge variant="purple" size="md">
            Seamless Workflow
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-snug">
            How ClipGenius Works in <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">
              4 Simple Steps
            </span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            From raw, unedited footage to viral-ready short clips posted on your channels.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 relative">
          {howItWorksSteps.map((stepItem) => (
            <div
              key={stepItem.step}
              className="relative p-5 sm:p-6 rounded-2xl bg-[#0F111C] border border-white/8 hover:border-purple-500/30 transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Step number badge & Icon */}
                <div className="flex items-center justify-between mb-3.5 sm:mb-4">
                  <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 border border-white/10 shrink-0">
                    {getStepIcon(stepItem.iconName)}
                  </div>
                  <span className="text-xl sm:text-2xl font-black text-slate-600">
                    0{stepItem.step}
                  </span>
                </div>

                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-purple-400 mb-1">
                  {stepItem.subtitle}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                  {stepItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                  {stepItem.description}
                </p>
              </div>

              {/* Step details checklist */}
              <div className="pt-3.5 sm:pt-4 border-t border-white/5 space-y-1.5">
                {stepItem.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
