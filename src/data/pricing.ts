import { PricingPlan } from '../types';

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Free Trial',
    tagline: 'Ideal for trying out the AI engine on your personal videos.',
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      '60 upload minutes per month',
      'Up to 10 AI generated clips / mo',
      '720p HD clip downloads',
      '3 core dynamic caption styles',
      'Standard AI speaker reframing',
      'Subtle ClipGenius watermark'
    ],
    ctaText: 'Get Started Free',
    ctaVariant: 'outline'
  },
  {
    id: 'creator-pro',
    name: 'Creator Pro',
    tagline: 'For podcasters, YouTubers & creators scaling short-form growth.',
    monthlyPrice: 29,
    annualPrice: 24, // $24/mo when billed annually ($288/yr)
    highlighted: true,
    badge: 'MOST POPULAR',
    features: [
      '300 upload minutes per month',
      'Unlimited viral clip exports',
      'Full 1080p & 4K 60fps renders',
      'All 20+ viral caption styles & animations',
      'AI Hook Virality Score predictor',
      'Smart B-Roll & SFX integration',
      'Zero watermarks',
      'Priority GPU processing queue'
    ],
    ctaText: 'Start 7-Day Free Trial',
    ctaVariant: 'primary'
  },
  {
    id: 'agency',
    name: 'Studio & Agency',
    tagline: 'For production agencies, media teams, and multi-channel brands.',
    monthlyPrice: 89,
    annualPrice: 72, // $72/mo when billed annually ($864/yr)
    features: [
      '1,200 upload minutes per month',
      'Unlimited high-speed exports',
      'Custom brand kit (Fonts, logos, colors)',
      'Multi-user team workspaces (5 seats)',
      'Batch processing & scheduled exports',
      'Dedicated cloud GPU rendering line',
      'Direct social media auto-publisher',
      '24/7 VIP priority support'
    ],
    ctaText: 'Upgrade to Studio',
    ctaVariant: 'secondary'
  }
];
