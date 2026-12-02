import React from 'react';
import { Star } from '../common/Icons';
import { testimonialsData } from '../../data/testimonials';
import { Badge } from '../common/Badge';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-24 relative overflow-hidden bg-[#0A0C14]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <Badge variant="emerald" size="md">
            Creator Success Stories
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-snug">
            Trusted by Top Creators &amp; <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400">
              Modern Media Studios
            </span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            See how podcasters, marketers, and video creators skyrocket their short-form views while saving dozens of hours every week.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="p-5 sm:p-8 rounded-2xl bg-[#0F121E] border border-white/8 hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                {/* Metric Badge */}
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-black bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {item.metrics}
                  </span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic mb-5 sm:mb-6">
                  "{item.quote}"
                </p>
              </div>

              {/* Author info */}
              <div className="pt-3.5 sm:pt-4 border-t border-white/5 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover ring-2 ring-emerald-500/30 shrink-0"
                />
                <div className="truncate">
                  <div className="text-xs sm:text-sm font-bold text-white truncate">
                    {item.author}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 truncate">
                    {item.role} • {item.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
