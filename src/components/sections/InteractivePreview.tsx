import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  Volume2,
  Sparkles,
  Flame,
  TrendingUp,
  Download,
  Layers
} from '../common/Icons';
import { demoPresets } from '../../data/demoPresets';

export const InteractivePreview: React.FC = () => {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '1:1'>('9:16');
  const [captionStyle, setCaptionStyle] = useState<'hormozi' | 'mrbeast' | 'neon'>('hormozi');
  const [activeWordIndex, setActiveWordIndex] = useState(0);

  const currentPreset = demoPresets[selectedPresetIndex];

  // Animate dynamic word by word highlights
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveWordIndex((prev) => (prev + 1) % currentPreset.captionSnippet.words.length);
    }, 450);
    return () => clearInterval(interval);
  }, [isPlaying, currentPreset]);

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center px-1">
      {/* Interactive Controls Bar */}
      <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 p-2.5 sm:p-3 bg-[#11131F]/90 border border-white/10 rounded-2xl mb-5 sm:mb-6 shadow-xl backdrop-blur-md">
        {/* Preset Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-400 mr-1 flex items-center gap-1 shrink-0">
            <Layers className="w-3.5 h-3.5 text-indigo-400" /> Demo:
          </span>
          {demoPresets.map((preset, index) => (
            <button
              key={preset.id}
              onClick={() => {
                setSelectedPresetIndex(index);
                setActiveWordIndex(0);
              }}
              className={`text-xs px-2.5 sm:px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer touch-manipulation min-h-[32px] ${
                selectedPresetIndex === index
                  ? 'bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.5)]'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {preset.title.length > 16 ? preset.title.slice(0, 16) + '...' : preset.title}
            </button>
          ))}
        </div>

        {/* Caption Style Switcher & Aspect Ratio */}
        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
          <div className="flex items-center bg-black/40 rounded-xl p-0.5 sm:p-1 border border-white/5">
            <button
              onClick={() => setCaptionStyle('hormozi')}
              className={`text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer touch-manipulation ${
                captionStyle === 'hormozi'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Hormozi
            </button>
            <button
              onClick={() => setCaptionStyle('mrbeast')}
              className={`text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer touch-manipulation ${
                captionStyle === 'mrbeast'
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              MrBeast
            </button>
            <button
              onClick={() => setCaptionStyle('neon')}
              className={`text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer touch-manipulation ${
                captionStyle === 'neon'
                  ? 'bg-pink-500/20 text-pink-300 border border-pink-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Neon
            </button>
          </div>

          {/* Aspect Ratio Toggle */}
          <div className="flex items-center bg-black/40 rounded-xl p-0.5 sm:p-1 border border-white/5 shrink-0">
            <button
              onClick={() => setAspectRatio('9:16')}
              className={`text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer touch-manipulation ${
                aspectRatio === '9:16'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              9:16
            </button>
            <button
              onClick={() => setAspectRatio('1:1')}
              className={`text-[10px] sm:text-[11px] px-2 sm:px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer touch-manipulation ${
                aspectRatio === '1:1'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              1:1
            </button>
          </div>
        </div>
      </div>

      {/* Mockup Frame Container */}
      <div className="relative flex justify-center w-full px-2">
        {/* Glow halo */}
        <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-[40px] blur-2xl opacity-70 pointer-events-none" />

        {/* Responsive Phone Frame: Never exceeds viewport */}
        <div
          className={`relative bg-[#090A10] border-2 sm:border-4 border-[#222638] rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl transition-all duration-300 ${
            aspectRatio === '9:16'
              ? 'w-full max-w-[280px] min-[360px]:max-w-[310px] sm:max-w-[340px] md:max-w-[360px] aspect-[9/16]'
              : 'w-full max-w-[280px] min-[360px]:max-w-[320px] sm:max-w-[360px] aspect-square'
          }`}
        >
          {/* Top Speaker / Camera Notch */}
          <div className="absolute top-1.5 sm:top-2 left-1/2 -translate-x-1/2 w-20 sm:w-28 h-3.5 sm:h-4 bg-[#1B1E2E] rounded-full z-30 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-slate-900 border border-slate-700 mr-1.5 sm:mr-2" />
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
          </div>

          {/* Simulated Video Canvas */}
          <div className="relative w-full h-full bg-gradient-to-b from-slate-900 via-[#101322] to-[#080911] flex flex-col justify-between p-3 sm:p-4 overflow-hidden select-none">
            {/* Background studio ambient lighting */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
              <div className="relative w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-gradient-to-tr from-indigo-600/30 to-purple-600/20 blur-3xl" />
            </div>

            {/* AI Active Speaker Framing Box */}
            <div className="absolute top-[16%] sm:top-[18%] left-[10%] right-[10%] h-[46%] sm:h-[48%] border border-dashed border-indigo-400/50 rounded-2xl pointer-events-none">
              {/* Corner targeting reticles */}
              <div className="absolute -top-1 -left-1 w-2.5 h-2.5 sm:w-3 sm:h-3 border-t-2 border-l-2 border-indigo-400" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 border-t-2 border-r-2 border-indigo-400" />
              <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 sm:w-3 sm:h-3 border-b-2 border-l-2 border-indigo-400" />
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 border-b-2 border-r-2 border-indigo-400" />

              {/* Speaker tracking label */}
              <div className="absolute -top-5 sm:-top-6 left-1.5 sm:left-2 flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-0.5 rounded bg-indigo-600/90 text-[9px] sm:text-[10px] font-bold text-white tracking-wide shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>AI: {currentPreset.speakerName}</span>
              </div>

              {/* Speaker Silhouette Graphic */}
              <div className="w-full h-full flex flex-col items-center justify-center text-center opacity-85 px-1">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-b from-indigo-400/20 to-purple-500/20 border border-white/10 flex items-center justify-center mb-1.5 sm:mb-2 shadow-inner">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-base sm:text-xl font-black text-white shadow-lg">
                    {currentPreset.speakerName.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-300 drop-shadow truncate max-w-full">
                  {currentPreset.speakerName}
                </span>
                <span className="text-[9px] sm:text-[10px] text-indigo-300 truncate max-w-full">
                  {currentPreset.channel}
                </span>
              </div>
            </div>

            {/* Top Bar inside Video: Viral Score & Sound wave */}
            <div className="relative z-20 pt-3 sm:pt-4 flex items-center justify-between">
              {/* Viral Potential Badge */}
              <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-black/60 backdrop-blur-md border border-amber-500/40 text-amber-300 text-[10px] sm:text-xs font-bold shadow-lg">
                <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 fill-amber-400 animate-pulse shrink-0" />
                <span>Score: {currentPreset.viralScore}/100</span>
              </div>

              {/* Sound wave / live audio bar */}
              <div className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                <Volume2 className="w-3 h-3 text-indigo-400" />
                <div className="flex items-end gap-0.5 h-2.5 sm:h-3">
                  <div className={`w-0.5 bg-indigo-400 rounded-full ${isPlaying ? 'h-2.5 sm:h-3 animate-pulse' : 'h-1'}`} />
                  <div className={`w-0.5 bg-indigo-400 rounded-full ${isPlaying ? 'h-2 animate-bounce' : 'h-1'}`} />
                  <div className={`w-0.5 bg-indigo-400 rounded-full ${isPlaying ? 'h-3 animate-pulse' : 'h-1'}`} />
                  <div className={`w-0.5 bg-indigo-400 rounded-full ${isPlaying ? 'h-1.5 animate-bounce' : 'h-1'}`} />
                </div>
              </div>
            </div>

            {/* Mid/Lower Dynamic Kinetic Captions */}
            <div className="relative z-20 my-auto pt-36 sm:pt-44 pb-4 sm:pb-6 text-center">
              <div className="inline-block max-w-full px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl backdrop-blur-sm bg-black/40 border border-white/5">
                <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 font-black uppercase tracking-tight text-xs sm:text-sm md:text-base leading-tight">
                  {currentPreset.captionSnippet.words.map((wordObj, i) => {
                    const isCurrent = activeWordIndex === i;

                    if (captionStyle === 'hormozi') {
                      return (
                        <span
                          key={i}
                          className={`transition-all duration-150 inline-block px-1 sm:px-1.5 py-0.5 rounded ${
                            isCurrent
                              ? 'bg-yellow-400 text-black font-extrabold scale-105 sm:scale-110 shadow-[0_0_15px_rgba(250,204,21,0.8)] rotate-[-1deg]'
                              : wordObj.highlight
                              ? 'text-yellow-400'
                              : 'text-white'
                          }`}
                        >
                          {wordObj.text} {wordObj.emoji && <span className="inline-block text-[10px] sm:text-xs">{wordObj.emoji}</span>}
                        </span>
                      );
                    }

                    if (captionStyle === 'mrbeast') {
                      return (
                        <span
                          key={i}
                          className={`transition-all duration-150 inline-block px-1 sm:px-1.5 py-0.5 rounded ${
                            isCurrent
                              ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-extrabold scale-105 sm:scale-115 shadow-[0_0_15px_rgba(52,211,153,0.8)]'
                              : wordObj.highlight
                              ? 'text-cyan-300'
                              : 'text-white'
                          }`}
                        >
                          {wordObj.text} {wordObj.emoji && <span className="inline-block text-[10px] sm:text-xs">{wordObj.emoji}</span>}
                        </span>
                      );
                    }

                    // neon
                    return (
                      <span
                        key={i}
                        className={`transition-all duration-150 inline-block px-1 sm:px-1.5 py-0.5 rounded ${
                          isCurrent
                            ? 'bg-pink-600 text-white font-extrabold scale-105 sm:scale-115 shadow-[0_0_20px_rgba(236,72,153,0.9)]'
                            : wordObj.highlight
                            ? 'text-pink-400'
                            : 'text-slate-100'
                        }`}
                      >
                        {wordObj.text} {wordObj.emoji && <span className="inline-block text-[10px] sm:text-xs">{wordObj.emoji}</span>}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Spoken sentence display */}
              <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-[11px] text-slate-400 italic line-clamp-1 px-2 sm:px-4 drop-shadow">
                "{currentPreset.sampleQuote}"
              </p>
            </div>

            {/* Bottom Controls inside Phone Frame */}
            <div className="relative z-20 space-y-1.5 sm:space-y-2 pb-1">
              {/* Progress bar */}
              <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${((activeWordIndex + 1) / currentPreset.captionSnippet.words.length) * 100}%`
                  }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-slate-300">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer text-white touch-manipulation"
                    aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
                  >
                    {isPlaying ? <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 ml-0.5 fill-current" />}
                  </button>
                  <span>{currentPreset.duration}</span>
                  <span className="text-slate-500 hidden min-[360px]:inline">/ {currentPreset.originalDuration}</span>
                </div>

                <div className="flex items-center gap-1">
                  <span className="flex items-center gap-1 text-[9px] sm:text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-1.5 sm:px-2 py-0.5 rounded border border-emerald-500/20">
                    <TrendingUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    Hook: 9.8
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights Bar below phone */}
      <div className="w-full max-w-lg mt-5 sm:mt-6 grid grid-cols-3 gap-1.5 sm:gap-3 text-center px-1">
        <div className="p-2 sm:p-3 rounded-xl bg-slate-900/60 border border-white/5">
          <div className="text-[10px] sm:text-xs text-slate-400">Viral Hooks</div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-white mt-0.5 flex items-center justify-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{currentPreset.detectedHooks} clips</span>
          </div>
        </div>
        <div className="p-2 sm:p-3 rounded-xl bg-slate-900/60 border border-white/5">
          <div className="text-[10px] sm:text-xs text-slate-400">Format Speed</div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-white mt-0.5 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>&lt; 30 sec</span>
          </div>
        </div>
        <div className="p-2 sm:p-3 rounded-xl bg-slate-900/60 border border-white/5">
          <div className="text-[10px] sm:text-xs text-slate-400">Resolution</div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-white mt-0.5 flex items-center justify-center gap-1">
            <Download className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>4K 60FPS</span>
          </div>
        </div>
      </div>
    </div>
  );
};
