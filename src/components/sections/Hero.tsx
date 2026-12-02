import React from 'react';
import { Star, ArrowRight } from '../common/Icons';
import { Badge } from '../common/Badge';
import { VideoInputCard } from './VideoInputCard';
import { InteractivePreview } from './InteractivePreview';
import { VideoInputMode } from '../../types';

interface HeroProps {
  onAnalyze: (payload: { type: VideoInputMode; value: string }) => void;
  onOpenRightsModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onAnalyze, onOpenRightsModal }) => {
  return (
    <section className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background radial gradient glow & grid lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px] sm:h-[650px] radial-gradient-hero pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem] sm:bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Top Announcement Pill */}
        <div className="flex flex-col items-center text-center space-y-4 sm:space-y-6 max-w-4xl mx-auto">
          <Badge variant="indigo" size="md" pulseDot className="cursor-pointer hover:border-indigo-400/50 max-w-[95%]">
            <span className="font-semibold shrink-0">⚡ ClipGenius 2.0:</span>
            <span className="text-slate-300 font-normal truncate">Active Speaker Tracking & Captions</span>
            <ArrowRight className="w-3.5 h-3.5 text-indigo-400 shrink-0 hidden min-[400px]:inline" />
          </Badge>

          {/* Main Headline */}
          <h1 className="text-3xl min-[375px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.15] sm:leading-[1.1] max-w-4xl">
            Turn Long Videos Into{' '}
            <span className="gradient-accent-text block sm:inline">
              Viral Short-Form Clips
            </span>{' '}
            In Seconds
          </h1>

          {/* Subheading */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 font-normal max-w-2xl leading-relaxed px-2">
            Paste your YouTube link or drop raw footage. Our AI automatically extracts viral hooks, tracks speakers in 9:16 portrait mode, and applies dynamic animated captions.
          </p>

          {/* Social Proof Avatars & Rating */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 pt-1">
            <div className="flex -space-x-2 overflow-hidden shrink-0">
              <img
                className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-[#08090E]"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="Creator avatar"
              />
              <img
                className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-[#08090E]"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                alt="Creator avatar"
              />
              <img
                className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-[#08090E]"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
                alt="Creator avatar"
              />
              <img
                className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-[#08090E]"
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
                alt="Creator avatar"
              />
            </div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="font-bold text-white">4.9/5</span>
              <span className="text-slate-400 text-xs hidden min-[400px]:inline">by 15,000+ creators & podcasters</span>
            </div>
          </div>
        </div>

        {/* Hero Video Input Card */}
        <div className="mt-8 sm:mt-12">
          <VideoInputCard
            onAnalyze={onAnalyze}
            onOpenRightsModal={onOpenRightsModal}
          />
        </div>

        {/* Live Interactive Preview Demo underneath */}
        <div className="mt-14 sm:mt-20">
          <div className="text-center mb-6 sm:mb-8 px-2">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              Interactive Live Engine Preview
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2.5">
              See What ClipGenius Generates
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-md mx-auto">
              Switch caption styles, aspect ratios, or test different video clips in real-time below.
            </p>
          </div>

          <InteractivePreview />
        </div>
      </div>
    </section>
  );
};
