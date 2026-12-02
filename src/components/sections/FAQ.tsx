import React, { useState } from 'react';
import { ChevronDown, ShieldAlert } from '../common/Icons';
import { faqsData } from '../../data/faqs';
import { Badge } from '../common/Badge';

interface FAQProps {
  onOpenRightsModal: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ onOpenRightsModal }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleOpen = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 relative overflow-hidden bg-[#07080E]">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <Badge variant="blue" size="md">
            Got Questions?
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-snug">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-400 max-w-xl mx-auto">
            Everything you need to know about ClipGenius AI technology, video rights, and short-form video generation.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-3 sm:space-y-4">
          {faqsData.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl sm:rounded-2xl bg-[#0D0F1A] border border-white/8 overflow-hidden transition-all duration-200 hover:border-white/15"
              >
                <button
                  type="button"
                  onClick={() => toggleOpen(faq.id)}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none min-h-[56px] touch-manipulation"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base md:text-lg font-bold text-white pr-2">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-slate-300 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-indigo-500/20 text-indigo-300' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                    {faq.id === 'faq-1' && (
                      <div className="mt-3 pt-3 border-t border-white/5">
                        <button
                          type="button"
                          onClick={onOpenRightsModal}
                          className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer py-1"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>Read full Creator Media Ownership & Rights Guidelines →</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
