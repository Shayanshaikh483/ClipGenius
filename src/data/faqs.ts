import { FaqItem } from '../types';

export const faqsData: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Can I process any video with ClipGenius?',
    answer: 'ClipGenius is engineered for content creators, agencies, and businesses processing their own original footage, interviews, podcasts, webinars, or content they have explicit license and permission to edit and repurpose. We take copyright compliance and creator ownership very seriously.'
  },
  {
    id: 'faq-2',
    question: 'How does ClipGenius know which parts of the video are the best hooks?',
    answer: 'Our AI analyzes multiple signals simultaneously: speech transcription sentiment, semantic hooks, speaker intonation & volume spikes, pacing velocity, and engagement drop-off heatmaps trained on thousands of viral short-form clips.'
  },
  {
    id: 'faq-3',
    question: 'Does it automatically reframe horizontal (16:9) video to portrait (9:16)?',
    answer: 'Yes! Our computer vision model tracks the primary speaker’s face and gaze in real-time. When two people are talking simultaneously, it can generate dynamic split screens or intelligently switch focus smoothly without harsh jumps.'
  },
  {
    id: 'faq-4',
    question: 'Can I customize font styles, colors, and animation templates?',
    answer: 'Absolutely. Choose from trending preset styles (such as Alex Hormozi bold yellow, MrBeast high-energy pop, sleek minimalist, or neon) or create your own brand preset with custom fonts, colors, and logo watermarks.'
  },
  {
    id: 'faq-5',
    question: 'What video file formats and lengths are supported?',
    answer: 'We support YouTube links as well as direct uploads in MP4, MOV, MKV, and WebM format up to 4GB in file size and up to 3 hours in length per video.'
  },
  {
    id: 'faq-6',
    question: 'Are there any commitments or hidden fees?',
    answer: 'No. You can start with our free trial tier with no credit card required. Paid plans are billed on a flexible monthly or discounted annual basis, and you can cancel anytime with one click.'
  }
];
