import React, { useState } from 'react';
import {
  Link as LinkIcon,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileVideo,
  ClipboardPaste,
  ShieldAlert
} from '../common/Icons';
import { Button } from '../common/Button';
import { VideoInputMode } from '../../types';

interface VideoInputCardProps {
  onAnalyze: (payload: { type: VideoInputMode; value: string }) => void;
  onOpenRightsModal: () => void;
}

export const VideoInputCard: React.FC<VideoInputCardProps> = ({
  onAnalyze,
  onOpenRightsModal
}) => {
  const [activeTab, setActiveTab] = useState<VideoInputMode>('url');
  const [videoUrl, setVideoUrl] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [rightsConfirmed, setRightsConfirmed] = useState(true);

  // Quick-fill sample links
  const sampleLinks = [
    {
      title: '🎙️ Founder Podcast (1h 14m)',
      url: 'https://www.youtube.com/watch?v=sample-podcast-arr'
    },
    {
      title: '🚀 Tech Keynote 2026 (48m)',
      url: 'https://www.youtube.com/watch?v=sample-tech-keynote'
    },
    {
      title: '📈 Creator Masterclass (1h 02m)',
      url: 'https://www.youtube.com/watch?v=sample-creator-hooks'
    }
  ];

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setVideoUrl(text);
        setErrorMessage('');
      }
    } catch {
      // Fallback
      setVideoUrl('https://www.youtube.com/watch?v=sample-podcast-arr');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!rightsConfirmed) {
      setErrorMessage('Please confirm that you have permission or rights to process this video.');
      return;
    }

    if (activeTab === 'url') {
      if (!videoUrl.trim()) {
        setErrorMessage('Please enter a valid YouTube or video URL.');
        return;
      }
      onAnalyze({ type: 'url', value: videoUrl });
    } else {
      if (!uploadedFile) {
        setErrorMessage('Please select a video file (MP4, MOV, MKV).');
        return;
      }
      onAnalyze({ type: 'upload', value: uploadedFile.name });
    }
  };

  return (
    <div
      id="hero-input"
      className="w-full max-w-2xl mx-auto rounded-2xl bg-[#0F111B]/95 border border-white/10 p-3.5 min-[375px]:p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all relative overflow-hidden"
    >
      {/* Background glow behind card */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Tabs */}
      <div className="flex items-center gap-1.5 sm:gap-2 p-1 bg-black/40 rounded-xl border border-white/5 mb-4 sm:mb-6">
        <button
          type="button"
          onClick={() => {
            setActiveTab('url');
            setErrorMessage('');
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-2 sm:px-4 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[40px] touch-manipulation ${
            activeTab === 'url'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <LinkIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="truncate">YouTube / Video URL</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('upload');
            setErrorMessage('');
          }}
          className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-2 sm:px-4 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[40px] touch-manipulation ${
            activeTab === 'upload'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="truncate">Upload Video File</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
        {activeTab === 'url' ? (
          <div className="space-y-2.5 sm:space-y-3">
            <div className="relative flex items-center">
              <div className="absolute left-3 sm:left-4 text-slate-400 pointer-events-none">
                <LinkIcon className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400" />
              </div>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => {
                  setVideoUrl(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Paste authorized YouTube or video URL..."
                className="w-full pl-9 sm:pl-12 pr-16 sm:pr-24 py-3 sm:py-3.5 bg-black/50 border border-white/10 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all min-h-[44px]"
              />
              <button
                type="button"
                onClick={handlePaste}
                className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 bg-white/8 hover:bg-white/15 border border-white/10 active:scale-95 transition-all cursor-pointer min-h-[32px] touch-manipulation"
                title="Paste from clipboard"
              >
                <ClipboardPaste className="w-3.5 h-3.5" />
                <span className="hidden min-[360px]:inline">Paste</span>
              </button>
            </div>

            {/* Quick sample chips */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-400 pt-0.5">
              <span className="text-slate-500 font-medium">Quick sample:</span>
              {sampleLinks.map((sample) => (
                <button
                  key={sample.title}
                  type="button"
                  onClick={() => {
                    setVideoUrl(sample.url);
                    setErrorMessage('');
                  }}
                  className="px-2 sm:px-2.5 py-1 rounded-md bg-white/5 hover:bg-indigo-500/20 hover:text-indigo-300 border border-white/5 hover:border-indigo-500/30 transition-all cursor-pointer touch-manipulation"
                >
                  {sample.title}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 sm:space-y-3">
            <label
              htmlFor="video-file-upload"
              className="flex flex-col items-center justify-center p-4 sm:p-6 border-2 border-dashed border-white/15 hover:border-indigo-500/50 rounded-xl bg-black/30 hover:bg-indigo-500/5 transition-all cursor-pointer group touch-manipulation text-center"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                <FileVideo className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                {uploadedFile ? uploadedFile.name : 'Click to select or drag video file'}
              </span>
              <span className="text-[10px] sm:text-xs text-slate-500 mt-1">
                MP4, MOV, MKV or WebM • Max 4GB per video
              </span>
              <input
                id="video-file-upload"
                type="file"
                accept="video/mp4,video/quicktime,video/x-matroska,video/webm"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            {uploadedFile && (
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300">
                <span className="flex items-center gap-1.5 sm:gap-2 truncate">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="truncate">{uploadedFile.name} ({(uploadedFile.size / (1024 * 1024)).toFixed(1)} MB)</span>
                </span>
                <button
                  type="button"
                  onClick={() => setUploadedFile(null)}
                  className="text-slate-400 hover:text-white ml-2 underline shrink-0 cursor-pointer p-1"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        )}

        {/* Error message */}
        {errorMessage && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Permission / Rights confirmation check */}
        <div className="pt-1 flex items-start gap-2 text-[11px] sm:text-xs text-slate-400">
          <input
            type="checkbox"
            id="rights-check"
            checked={rightsConfirmed}
            onChange={(e) => setRightsConfirmed(e.target.checked)}
            className="mt-0.5 rounded bg-black/60 border-white/20 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0 cursor-pointer min-h-[16px] min-w-[16px]"
          />
          <label htmlFor="rights-check" className="cursor-pointer leading-relaxed">
            I confirm I own this video or have authorized permission from the rights holder to clip and reformat it.{' '}
            <button
              type="button"
              onClick={onOpenRightsModal}
              className="text-indigo-400 hover:underline inline-flex items-center gap-1 font-medium"
            >
              <ShieldAlert className="w-3 h-3 inline" />
              Usage policy
            </button>
          </label>
        </div>

        {/* Action Button */}
        <div className="pt-1.5">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full font-bold shadow-[0_0_25px_rgba(99,102,241,0.4)]"
            icon={<Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-200" />}
          >
            Generate Viral Clips with AI
          </Button>
        </div>

        {/* Feature Pills */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-4 pt-2 text-[10px] sm:text-[11px] text-slate-400 flex-wrap">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            No credit card needed
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            Auto 9:16 Face Centering
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
            Dynamic Captions
          </span>
        </div>
      </form>
    </div>
  );
};
