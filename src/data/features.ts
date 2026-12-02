import { FeatureItem } from '../types';

export const featuresData: FeatureItem[] = [
  {
    id: 'speaker-tracking',
    title: 'AI Smart Framing & Speaker Tracking',
    description: 'Converts horizontal 16:9 video to dynamic 9:16 vertical clips. Automatically recognizes active speakers and reframes or splits screens smoothly.',
    iconName: 'UserCheck',
    metricBadge: 'Active Focus',
    badgeColor: 'emerald',
    category: 'editing'
  },
  {
    id: 'kinetic-captions',
    title: 'Kinetic Dynamic Captions & Emojis',
    description: 'Auto-transcribes with 99.2% accuracy. Generates punchy, word-by-word highlighted captions styled like Alex Hormozi and MrBeast with contextual emojis.',
    iconName: 'Subtitles',
    metricBadge: '99.2% Accuracy',
    badgeColor: 'indigo',
    category: 'editing'
  },
  {
    id: 'virality-engine',
    title: 'AI Virality & Hook Detection',
    description: 'Analyzes speech sentiment, narrative pacing, and peak audience retention moments to isolate clips with the highest probability of going viral.',
    iconName: 'Flame',
    metricBadge: 'Retention Engine',
    badgeColor: 'amber',
    category: 'intelligence'
  },
  {
    id: 'b-roll-sound',
    title: 'Automated B-Roll & SFX Placement',
    description: 'Matches spoken keywords with high-definition contextual visual overlays, zooms, and subtle audio whooshes to eliminate dead space.',
    iconName: 'Sparkles',
    metricBadge: 'Smart Overlay',
    badgeColor: 'purple',
    category: 'editing'
  },
  {
    id: 'multi-platform',
    title: 'Multi-Platform 1-Click Export',
    description: 'Pre-configured aspect ratios and metadata exports tailored specifically for YouTube Shorts, Instagram Reels, TikTok, and LinkedIn.',
    iconName: 'Share2',
    metricBadge: '4K 60fps',
    badgeColor: 'blue',
    category: 'distribution'
  },
  {
    id: 'seo-repurpose',
    title: 'Viral Title & SEO Repurposing',
    description: 'Automatically creates engaging hook titles, YouTube Shorts descriptions, relevant hashtags, and transcript summaries ready for immediate posting.',
    iconName: 'FileText',
    metricBadge: 'Auto Copywriting',
    badgeColor: 'rose',
    category: 'intelligence'
  }
];
