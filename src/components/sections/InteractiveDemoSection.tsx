import React, { useState } from 'react';
import {
  Scissors,
  Check,
  Zap,
  Wand2,
  Type
} from '../common/Icons';
import { Badge } from '../common/Badge';

export const InteractiveDemoSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'reframing' | 'captions' | 'virality'>('reframing');
  const [showFaceBox, setShowFaceBox] = useState(true);
  const [highlightColor, setHighlightColor] = useState<'yellow' | 'cyan' | 'pink'>('yellow');

  return (
    <section id="demo" className="py-16 sm:py-24 relative overflow-hidden bg-[#080910]">
      {/* Background glow */}
      <div className="absolute top-1/3 right-1/4 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 space-y-3 sm:space-y-4">
          <Badge variant="purple" size="md">
            Interactive Playground
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-snug">
            Test the AI Video Engine In Real Time
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            See how ClipGenius handles speaker tracking, kinetic subtitle typography, and virality scoring before you upload your first video.
          </p>
        </div>

        {/* Feature Tabs (Scrollable on small mobile) */}
        <div className="flex items-center justify-center mb-6 sm:mb-10 px-1">
          <div className="flex p-1 sm:p-1.5 rounded-2xl bg-[#111322] border border-white/10 shadow-lg max-w-full overflow-x-auto no-scrollbar gap-1">
            <button
              onClick={() => setActiveTab('reframing')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap min-h-[40px] touch-manipulation ${
                activeTab === 'reframing'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Scissors className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>
                <span className="hidden min-[380px]:inline">Smart </span>Reframing
              </span>
            </button>
            <button
              onClick={() => setActiveTab('captions')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap min-h-[40px] touch-manipulation ${
                activeTab === 'captions'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Type className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>
                <span className="hidden min-[380px]:inline">Kinetic </span>Subtitles
              </span>
            </button>
            <button
              onClick={() => setActiveTab('virality')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap min-h-[40px] touch-manipulation ${
                activeTab === 'virality'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Virality<span className="hidden min-[420px]:inline"> Engine</span></span>
            </button>
          </div>
        </div>

        {/* Interactive Sandbox Card */}
        <div className="rounded-2xl sm:rounded-3xl bg-[#0D0F1B] border border-white/10 p-4 sm:p-7 lg:p-10 shadow-2xl">
          {activeTab === 'reframing' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div className="space-y-4 sm:space-y-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Computer Vision Speaker Tracking</span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-snug">
                  Never Lose the Speaker in 9:16 Portrait
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Traditional video cropping cuts off speakers whenever they move or when multiple people converse. ClipGenius uses computer vision face tracking to dynamically follow active speakers and automatically create split-screens during multi-person dialogue.
                </p>

                {/* Interactive Toggles */}
                <div className="pt-1 space-y-3">
                  <div className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl bg-white/5 border border-white/8">
                    <span className="text-xs sm:text-sm font-semibold text-slate-200">
                      Show AI Face Tracking Bounding Box
                    </span>
                    <button
                      onClick={() => setShowFaceBox(!showFaceBox)}
                      className={`w-11 sm:w-12 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer touch-manipulation ${
                        showFaceBox ? 'bg-indigo-600 justify-end' : 'bg-slate-700 justify-start'
                      }`}
                      aria-label="Toggle face tracking box"
                    >
                      <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                  <div className="p-3 sm:p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                    <div className="text-[10px] sm:text-xs text-slate-400">Tracking Latency</div>
                    <div className="text-base sm:text-lg font-bold text-emerald-400 mt-0.5">0.04 ms</div>
                  </div>
                  <div className="p-3 sm:p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                    <div className="text-[10px] sm:text-xs text-slate-400">Speaker Confidence</div>
                    <div className="text-base sm:text-lg font-bold text-indigo-400 mt-0.5">99.8%</div>
                  </div>
                </div>
              </div>

              {/* Visual Reframing Comparison Container */}
              <div className="relative rounded-2xl bg-[#090A12] border border-white/10 p-3 sm:p-6 flex flex-col items-center justify-center">
                <div className="w-full text-[11px] sm:text-xs font-semibold text-slate-400 mb-2.5 sm:mb-3 flex items-center justify-between">
                  <span>16:9 Landscape Original</span>
                  <span className="text-indigo-400">AI 9:16 Portrait Target</span>
                </div>

                {/* 16:9 Canvas with 9:16 Crop Window Overlay */}
                <div className="relative w-full aspect-video rounded-xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-white/15 overflow-hidden flex items-center justify-center">
                  {/* Speaker 1 representation */}
                  <div className="absolute left-[16%] sm:left-[20%] flex flex-col items-center">
                    <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-full bg-indigo-500/30 border border-indigo-400/40 flex items-center justify-center font-bold text-white text-[10px] sm:text-xs">
                      Guest
                    </div>
                  </div>

                  {/* Speaker 2 (Active Focus) */}
                  <div className="absolute left-[54%] sm:left-[58%] flex flex-col items-center">
                    <div className="w-11 h-11 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 border sm:border-2 border-indigo-300 flex items-center justify-center font-bold text-white text-xs sm:text-sm shadow-[0_0_20px_rgba(99,102,241,0.5)]">
                      Host
                    </div>
                    {showFaceBox && (
                      <div className="absolute -inset-1.5 sm:-inset-2 border-2 border-dashed border-emerald-400 rounded-2xl flex items-start justify-end p-0.5 sm:p-1 pointer-events-none animate-pulse">
                        <span className="text-[8px] sm:text-[9px] bg-emerald-500 text-black font-extrabold px-1 rounded">
                          TRACKED
                        </span>
                      </div>
                    )}
                  </div>

                  {/* 9:16 Window Cutout */}
                  <div className="absolute top-0 bottom-0 left-[42%] sm:left-[45%] w-[38%] sm:w-[35%] border-2 border-indigo-500 bg-indigo-500/10 backdrop-contrast-125 shadow-[0_0_25px_rgba(99,102,241,0.3)] pointer-events-none flex items-start justify-center pt-1.5 sm:pt-2">
                    <span className="text-[8px] sm:text-[10px] uppercase font-black tracking-widest text-white bg-indigo-600 px-1.5 sm:px-2 py-0.5 rounded shadow">
                      9:16 Frame
                    </span>
                  </div>
                </div>

                <p className="text-[11px] sm:text-xs text-slate-400 mt-3 text-center">
                  The AI keeps the active speaker centered in the 9:16 vertical frame without manual keyframing.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'captions' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div className="space-y-4 sm:space-y-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
                  <Type className="w-3.5 h-3.5" />
                  <span>Customizable Viral Caption Engine</span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-snug">
                  Word-By-Word Kinetic Subtitles
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Over 85% of social media users watch vertical videos with the sound muted. Animated, high-contrast captions with contextual emojis increase average viewer retention by over 240%.
                </p>

                {/* Subtitle style controls */}
                <div className="space-y-3 pt-1">
                  <div>
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Highlight Color Palette
                    </label>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <button
                        onClick={() => setHighlightColor('yellow')}
                        className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all min-h-[38px] touch-manipulation ${
                          highlightColor === 'yellow'
                            ? 'bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.5)]'
                            : 'bg-white/5 text-slate-300'
                        }`}
                      >
                        Hormozi Gold
                      </button>
                      <button
                        onClick={() => setHighlightColor('cyan')}
                        className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all min-h-[38px] touch-manipulation ${
                          highlightColor === 'cyan'
                            ? 'bg-cyan-400 text-black shadow-[0_0_15px_rgba(34,211,238,0.5)]'
                            : 'bg-white/5 text-slate-300'
                        }`}
                      >
                        Cyber Cyan
                      </button>
                      <button
                        onClick={() => setHighlightColor('pink')}
                        className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all min-h-[38px] touch-manipulation ${
                          highlightColor === 'pink'
                            ? 'bg-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]'
                            : 'bg-white/5 text-slate-300'
                        }`}
                      >
                        Hot Pink
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtitle Live Preview Box */}
              <div className="rounded-2xl bg-[#090A12] border border-white/10 p-5 sm:p-8 flex flex-col items-center justify-center min-h-[220px] sm:min-h-[260px] text-center">
                <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4 sm:mb-6">
                  Live Typography Preview
                </div>

                <div className="text-lg min-[360px]:text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white leading-relaxed max-w-full break-words">
                  STOP SELLING{' '}
                  <span
                    className={`inline-block px-1.5 sm:px-2 py-0.5 rounded transition-all duration-200 rotate-[-1deg] ${
                      highlightColor === 'yellow'
                        ? 'bg-yellow-400 text-black shadow-[0_0_20px_rgba(250,204,21,0.7)]'
                        : highlightColor === 'cyan'
                        ? 'bg-cyan-400 text-black shadow-[0_0_20px_rgba(34,211,238,0.7)]'
                        : 'bg-pink-500 text-white shadow-[0_0_20px_rgba(236,72,153,0.7)]'
                    }`}
                  >
                    HOURS
                  </span>{' '}
                  AND START BUILDING{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                    SYSTEMS! 🚀
                  </span>
                </div>

                <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 text-[11px] sm:text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Auto-emoji placement
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> 99.2% transcription accuracy
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'virality' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div className="space-y-4 sm:space-y-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-semibold border border-amber-500/20">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Predictive Virality Engine</span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-snug">
                  Know Which Clip Will Go Viral Before Posting
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  ClipGenius evaluates video transcripts against millions of viral data points: hook intensity in the first 3 seconds, speech velocity shifts, emotional resolution, and narrative curiosity gaps.
                </p>

                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between text-xs text-slate-300 p-2.5 rounded-lg bg-white/5">
                    <span>Hook Strength (0-3s)</span>
                    <span className="font-bold text-emerald-400">9.8 / 10 (Critical)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-300 p-2.5 rounded-lg bg-white/5">
                    <span>Curiosity Gap Score</span>
                    <span className="font-bold text-indigo-400">9.4 / 10</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-300 p-2.5 rounded-lg bg-white/5">
                    <span>Drop-off Risk Probability</span>
                    <span className="font-bold text-emerald-400">Low (8.2%)</span>
                  </div>
                </div>
              </div>

              {/* Virality Graph Simulation Card */}
              <div className="rounded-2xl bg-[#090A12] border border-white/10 p-4 sm:p-6 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">Simulated Retention Curve</span>
                  <span className="text-amber-400 font-semibold">97% Virality Score</span>
                </div>

                {/* Animated Simulated Wave Curve */}
                <div className="h-28 sm:h-32 w-full flex items-end gap-1 sm:gap-1.5 pt-4 pb-2 px-1 sm:px-2 bg-black/40 rounded-xl border border-white/5">
                  {[70, 85, 95, 98, 92, 88, 94, 96, 91, 89, 93, 97, 86, 90, 95, 92].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-indigo-600 to-amber-400 rounded-t-sm hover:from-indigo-500 hover:to-amber-300 transition-all min-w-[4px]"
                      style={{ height: `${height}%` }}
                      title={`Minute ${i + 1}: ${height}% retention`}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-slate-400">
                  <span>0:00 (Hook)</span>
                  <span className="text-amber-400 font-bold">Peak: 0:24</span>
                  <span>0:45 (CTA)</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
