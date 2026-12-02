import { DemoPreset } from '../types';

export const demoPresets: DemoPreset[] = [
  {
    id: 'podcast',
    title: 'How to scale from 0 to $1M ARR in 12 Months',
    channel: 'The Founder Mindset Podcast',
    views: '1.4M Potential',
    duration: '0:42',
    originalDuration: '1h 14m',
    viralScore: 97,
    detectedHooks: 8,
    speakerName: 'Sarah Jenkins',
    sampleQuote: 'If you want 10x leverage, stop selling your time and start productizing your systems.',
    captionSnippet: {
      words: [
        { text: 'THE', highlight: false },
        { text: 'SECRET', highlight: true, emoji: '🔥' },
        { text: 'TO', highlight: false },
        { text: '10X', highlight: true, emoji: '🚀' },
        { text: 'GROWTH', highlight: true },
        { text: 'IS', highlight: false },
        { text: 'SYSTEMS', highlight: true, emoji: '⚡' }
      ]
    },
    tags: ['Business', 'SaaS', 'Startup', 'Productivity']
  },
  {
    id: 'keynote',
    title: 'The AI Revolution Happening Right Under Our Noses',
    channel: 'TechVision Keynotes 2026',
    views: '890K Potential',
    duration: '0:35',
    originalDuration: '48m',
    viralScore: 94,
    detectedHooks: 6,
    speakerName: 'Dr. Liam Scott',
    sampleQuote: 'The companies that win will not be those building the biggest models, but those with the deepest workflow integration.',
    captionSnippet: {
      words: [
        { text: 'AI', highlight: true, emoji: '🤖' },
        { text: 'WON\'T', highlight: false },
        { text: 'REPLACE', highlight: false },
        { text: 'YOU,', highlight: false },
        { text: 'SOMEONE', highlight: true },
        { text: 'USING', highlight: false },
        { text: 'AI', highlight: true },
        { text: 'WILL!', highlight: true, emoji: '💡' }
      ]
    },
    tags: ['Artificial Intelligence', 'Future', 'Tech']
  },
  {
    id: 'interview',
    title: 'Why 99% of creators quit before their breakout video',
    channel: 'Creator Economy Deep Dive',
    views: '2.1M Potential',
    duration: '0:49',
    originalDuration: '1h 02m',
    viralScore: 98,
    detectedHooks: 11,
    speakerName: 'Alex Rivera',
    sampleQuote: 'Consistency without iteration is just wasted energy. You need rapid feedback loops.',
    captionSnippet: {
      words: [
        { text: 'NEVER', highlight: true, emoji: '🛑' },
        { text: 'POST', highlight: false },
        { text: 'WITHOUT', highlight: false },
        { text: 'A', highlight: false },
        { text: 'CLEAR', highlight: true },
        { text: '3-SECOND', highlight: true, emoji: '⏱️' },
        { text: 'HOOK!', highlight: true, emoji: '💥' }
      ]
    },
    tags: ['Content Creation', 'Growth', 'Social Media']
  }
];
