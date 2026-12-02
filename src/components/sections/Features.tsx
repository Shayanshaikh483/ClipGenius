import React from 'react';
import {
  UserCheck,
  Subtitles,
  Flame,
  Sparkles,
  Share2,
  FileText,
  Zap
} from '../common/Icons';
import { featuresData } from '../../data/features';
import { Badge } from '../common/Badge';

export const Features: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />;
      case 'Subtitles':
        return <Subtitles className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" />;
      case 'Flame':
        return <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />;
      case 'Share2':
        return <Share2 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />;
      case 'FileText':
        return <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400" />;
      default:
        return <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="features" className="py-16 sm:py-24 relative overflow-hidden bg-[#0A0C14]/60">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <Badge variant="indigo" size="md">
            Cutting-Edge AI Capabilities
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-snug">
            Engineered for High-Retention <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Short-Form Content Growth
            </span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            Everything manual video editors do in 4 hours, ClipGenius executes in under 60 seconds.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              className="group relative p-5 sm:p-7 rounded-2xl bg-[#0F121E]/80 border border-white/8 hover:border-indigo-500/30 transition-all duration-300 hover:shadow-[0_15px_35px_-10px_rgba(99,102,241,0.2)] sm:hover:-translate-y-1 flex flex-col justify-between"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div>
                {/* Header with Icon and Metric Badge */}
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                    {getIcon(feature.iconName)}
                  </div>
                  {feature.metricBadge && (
                    <span className="text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 sm:py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 truncate max-w-[150px]">
                      {feature.metricBadge}
                    </span>
                  )}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Bottom interactive highlight */}
              <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-white/5 flex items-center text-xs font-semibold text-indigo-400 group-hover:text-indigo-300">
                <span>Explore capability</span>
                <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
