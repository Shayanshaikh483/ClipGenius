import { HowItWorksStep } from '../types';

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: 1,
    title: 'Drop Your Video or Link',
    subtitle: 'Upload or Paste URL',
    description: 'Paste any authorized YouTube URL or drop your raw video files (MP4, MOV) up to 4K resolution.',
    details: ['YouTube link support', 'MP4 / MOV up to 4GB', 'Automatic audio-video sync'],
    iconName: 'Link'
  },
  {
    step: 2,
    title: 'AI Scans & Scores Best Hooks',
    subtitle: 'Virality Analysis Engine',
    description: 'Our proprietary language model evaluates narrative peaks, emotional punches, and viral hook probability.',
    details: ['Sentiment & energy graph', 'Speaker transition mapping', 'Virality rating 1-100'],
    iconName: 'Cpu'
  },
  {
    step: 3,
    title: 'Smart Reframe & Kinetic Captions',
    subtitle: 'Automated 9:16 Reformatting',
    description: 'AI reframes speakers smoothly into portrait mode, embeds animated subtitles with emojis, and adds sound cues.',
    details: ['Face tracking centering', 'Alex Hormozi caption styles', 'Contextual emojis & B-roll'],
    iconName: 'Sparkles'
  },
  {
    step: 4,
    title: 'Export & Dominate Social Feeds',
    subtitle: 'Ready to Publish in Seconds',
    description: 'Download crisp 1080p/4K vertical clips or push directly to TikTok, YouTube Shorts, and Instagram Reels.',
    details: ['Auto-generated title & hashtags', 'Single or batch 1-click download', 'Direct scheduled publishing'],
    iconName: 'Rocket'
  }
];
