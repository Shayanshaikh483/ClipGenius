import React from 'react';
import { Sparkles, Shield, Heart } from '../common/Icons';

interface FooterProps {
  onOpenRightsModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenRightsModal }) => {
  return (
    <footer className="border-t border-white/10 bg-[#06070B] text-slate-400 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 sm:gap-10">
          {/* Brand info */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 p-0.5">
                <div className="w-full h-full bg-[#08090E] rounded-[6px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
              <span className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Clip<span className="text-indigo-400">Genius</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-sm text-xs sm:text-sm leading-relaxed">
              The AI video clipping platform engineered for creators, podcasters, and marketing teams to turn long videos into viral short-form assets in minutes.
            </p>
            <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-500">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
              <span>AI Processing Engine: Operational (99.98% Uptime)</span>
            </div>
          </div>

          {/* Product links */}
          <div className="space-y-3">
            <h4 className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-200">
              Product
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#features" className="hover:text-white transition-colors block py-0.5">
                  AI Speaker Tracking
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors block py-0.5">
                  Kinetic Captions
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors block py-0.5">
                  Virality Hook Engine
                </a>
              </li>
              <li>
                <a href="#demo" className="hover:text-white transition-colors block py-0.5">
                  Live Playground
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors block py-0.5">
                  Pricing Plans
                </a>
              </li>
            </ul>
          </div>

          {/* Resources & Integrations */}
          <div className="space-y-3">
            <h4 className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-200">
              Integrations
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <span className="hover:text-white transition-colors cursor-pointer block py-0.5">
                  YouTube Shorts
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer block py-0.5">
                  TikTok Direct
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer block py-0.5">
                  Instagram Reels
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer block py-0.5">
                  Podcast RSS
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer block py-0.5">
                  Developer API
                </span>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="col-span-2 sm:col-span-1 space-y-3">
            <h4 className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-200">
              Trust & Legal
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={onOpenRightsModal}
                  className="text-left text-indigo-300 hover:text-indigo-200 transition-colors flex items-center gap-1.5 cursor-pointer py-0.5"
                >
                  <Shield className="w-3.5 h-3.5 shrink-0" />
                  <span>Media Rights & Use</span>
                </button>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer block py-0.5">
                  Terms of Service
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer block py-0.5">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer block py-0.5">
                  DMCA Compliance
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer block py-0.5">
                  Data Security
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Creator Rights Banner inside Footer */}
        <div className="mt-10 sm:mt-12 p-3.5 sm:p-4 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
            <span className="leading-relaxed">
              <strong className="text-slate-300">Creator Responsibility:</strong> ClipGenius is designed for content creators to process their own recordings or videos they have express authorization to edit.
            </span>
          </div>
          <button
            onClick={onOpenRightsModal}
            className="text-indigo-400 hover:underline shrink-0 text-xs font-medium cursor-pointer"
          >
            Review Usage Policy →
          </button>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs text-slate-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} ClipGenius AI Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Crafted with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 shrink-0" /> for high-impact video creators
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
