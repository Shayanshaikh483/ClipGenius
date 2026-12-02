import React from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, Scale } from '../common/Icons';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';

interface RightsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RightsModal: React.FC<RightsModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Media Ownership & Fair Use Guidelines"
      subtitle="Ensuring lawful, creator-first video clipping and ethical AI usage"
      maxWidth="xl"
    >
      <div className="space-y-4 sm:space-y-5 text-xs sm:text-sm text-slate-300">
        <div className="p-3.5 sm:p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs sm:text-sm text-indigo-200 flex items-start gap-2.5 sm:gap-3">
          <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>ClipGenius Core Principle:</strong> ClipGenius is an AI-assisted video editing tool built to streamline repurposing for content creators, authorized agencies, and rights holders.
          </p>
        </div>

        <div className="space-y-2 sm:space-y-3">
          <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            Approved Video Sources
          </h4>
          <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-300 pl-5 list-disc leading-relaxed">
            <li>Original videos, podcasts, interviews, or streams produced by yourself or your organization.</li>
            <li>Client footage for which your agency holds an active commercial video editing or production agreement.</li>
            <li>Public domain or Creative Commons Zero (CC0) / Creative Commons Attribution (CC-BY) media compliant with respective license terms.</li>
            <li>Footage used strictly under applicable statutory Fair Use / Fair Dealing doctrines for criticism, commentary, news reporting, or educational critique.</li>
          </ul>
        </div>

        <div className="space-y-2 sm:space-y-3">
          <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            Prohibited Practices
          </h4>
          <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-300 pl-5 list-disc leading-relaxed">
            <li>Unauthorized commercial re-uploading or monetization of copyrighted third-party videos without rights holder permission.</li>
            <li>Misrepresenting ownership of intellectual property created by other creators or brands.</li>
            <li>Scraping and publishing content that violates platform terms of service or copyright law.</li>
          </ul>
        </div>

        <div className="p-3 sm:p-3.5 rounded-xl bg-slate-900 border border-white/5 text-[11px] sm:text-xs text-slate-400 flex items-start sm:items-center gap-2.5 sm:gap-3">
          <Scale className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300 shrink-0 mt-0.5 sm:mt-0" />
          <span className="leading-relaxed">
            Users remain solely responsible for ensuring that all uploaded or linked media complies with intellectual property laws and copyright requirements.
          </span>
        </div>

        <div className="pt-2 flex justify-end">
          <Button variant="primary" size="md" onClick={onClose} className="w-full sm:w-auto">
            I Understand &amp; Agree
          </Button>
        </div>
      </div>
    </Modal>
  );
};
