export type VideoInputMode = 'url' | 'upload';

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  ctaText: string;
  ctaVariant: 'primary' | 'secondary' | 'outline';
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  metricBadge?: string;
  badgeColor?: string;
  category: 'editing' | 'intelligence' | 'distribution';
}

export interface HowItWorksStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  metrics: string;
  platform: 'YouTube' | 'TikTok' | 'Podcast';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DemoPreset {
  id: string;
  title: string;
  channel: string;
  views: string;
  duration: string;
  originalDuration: string;
  viralScore: number;
  detectedHooks: number;
  speakerName: string;
  sampleQuote: string;
  captionSnippet: {
    words: { text: string; highlight?: boolean; emoji?: string }[];
  };
  tags: string[];
}
