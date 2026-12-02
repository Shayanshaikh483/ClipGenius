import React, { useState } from 'react';
import {
  Flame,
  Download,
  Share2,
  CheckCircle2,
  Clock,
  Info,
  Copy
} from '../common/Icons';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { VideoInputMode } from '../../types';

interface ClipResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  inputData: { type: VideoInputMode; value: string } | null;
  onSelectPlan: (planName: string) => void;
}

export const ClipResultModal: React.FC<ClipResultModalProps> = ({
  isOpen,
  onClose,
  inputData,
  onSelectPlan
}) => {
  const [selectedClipId, setSelectedClipId] = useState<string>('clip-1');
  const [copiedTitle, setCopiedTitle] = useState(false);

  if (!inputData) return null;

  const mockClips = [
    {
      id: 'clip-1',
      title: 'The #1 Non-Obvious Secret to 10x Scale in 2026',
      timestamp: '03:14 - 03:56',
      duration: '42s',
      viralScore: 98,
      reason: 'Sudden tone shift, high emotional contrast, strong question opener',
      tags: ['Growth', 'Mindset', 'Strategy']
    },
    {
      id: 'clip-2',
      title: 'Why Most Teams Fail Their First Automation Pipeline',
      timestamp: '14:20 - 15:08',
      duration: '48s',
      viralScore: 94,
      reason: 'Surprising contrarian opinion with relatable pain point',
      tags: ['Engineering', 'Mistakes', 'Advice']
    },
    {
      id: 'clip-3',
      title: 'How We Solved Customer Churn With One Simple Email',
      timestamp: '27:45 - 28:19',
      duration: '34s',
      viralScore: 91,
      reason: 'Specific case study data with actionable curiosity hook',
      tags: ['Case Study', 'Retention']
    },
    {
      id: 'clip-4',
      title: 'The Hardest Truth No One Tells First-Time Founders',
      timestamp: '41:10 - 41:52',
      duration: '42s',
      viralScore: 88,
      reason: 'High authenticity, personal vulnerability and story climax',
      tags: ['Startup', 'Leadership']
    }
  ];

  const selectedClip = mockClips.find((c) => c.id === selectedClipId) || mockClips[0];

  const handleCopyTitle = () => {
    navigator.clipboard.writeText(selectedClip.title);
    setCopiedTitle(true);
    setTimeout(() => setCopiedTitle(false), 2000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="AI Clip Generator — Analysis Preview"
      subtitle="AI identified 4 high-retention vertical clips from your video"
      maxWidth="2xl"
    >
      <div className="space-y-4 sm:space-y-6">
        {/* Prototype information alert */}
        <div className="p-3 sm:p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 flex items-start gap-2.5">
          <Info className="w-4 h-4 shrink-0 text-indigo-400 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Frontend Architectural Preview:</strong> Source:{' '}
            <code className="text-white bg-black/40 px-1.5 py-0.5 rounded font-mono truncate max-w-[200px] sm:max-w-xs inline-block align-bottom">
              {inputData.value}
            </code>
            . In the full production environment, the backend media pipeline analyzes the audio stream and renders 4K portrait exports.
          </div>
        </div>

        {/* Selected Clip Highlight Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#141727] border border-white/10 space-y-3.5 sm:space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                Score: {selectedClip.viralScore}/100
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                {selectedClip.timestamp} ({selectedClip.duration})
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {selectedClip.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-start justify-between gap-2.5">
              <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                "{selectedClip.title}"
              </h4>
              <button
                onClick={handleCopyTitle}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer shrink-0 min-h-[32px] min-w-[32px] flex items-center justify-center touch-manipulation"
                title="Copy Title"
              >
                {copiedTitle ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              <strong className="text-slate-300">Hook Analysis:</strong> {selectedClip.reason}
            </p>
          </div>

          {/* Quick preset action controls */}
          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            <Button
              size="sm"
              variant="primary"
              icon={<Download className="w-4 h-4" />}
              onClick={() => onSelectPlan('Creator Pro')}
              className="w-full sm:w-auto font-semibold"
            >
              Export 9:16 Short (4K)
            </Button>
            <Button
              size="sm"
              variant="secondary"
              icon={<Share2 className="w-4 h-4" />}
              onClick={() => onSelectPlan('Creator Pro')}
              className="w-full sm:w-auto"
            >
              Publish to Shorts/TikTok
            </Button>
          </div>
        </div>

        {/* List of Detected Clips */}
        <div className="space-y-2">
          <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">
            Detected Viral Segments ({mockClips.length})
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
            {mockClips.map((clip) => {
              const isSelected = selectedClipId === clip.id;
              return (
                <div
                  key={clip.id}
                  onClick={() => setSelectedClipId(clip.id)}
                  className={`p-3 sm:p-3.5 rounded-xl border transition-all cursor-pointer text-left touch-manipulation ${
                    isSelected
                      ? 'bg-indigo-600/15 border-indigo-500/50 shadow-sm'
                      : 'bg-white/3 border-white/8 hover:bg-white/5 active:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-indigo-300">
                      {clip.duration} • {clip.timestamp}
                    </span>
                    <span className="text-[10px] font-black text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded">
                      ★ {clip.viralScore}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-white line-clamp-1">
                    {clip.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer actions */}
        <div className="pt-2 sm:pt-3 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-xs text-slate-400 text-center sm:text-left">
          <span>Need auto-scheduling and team collaboration?</span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              onClose();
              onSelectPlan('Creator Pro');
            }}
            className="w-full sm:w-auto"
          >
            Explore Creator Pro Features
          </Button>
        </div>
      </div>
    </Modal>
  );
};
