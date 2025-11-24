import { ChartBar, Wand2, Video, Settings, Scissors, Layers, Eye } from 'lucide-react';

export const APP_NAME = "RetainAI";

export const NAV_ITEMS = [
  { id: 'DASHBOARD', label: 'Dashboard', icon: ChartBar },
  { id: 'NEW_PROJECT', label: 'New Project', icon: Video },
  { id: 'SMART_ANALYZER', label: 'Smart Analyzer', icon: Wand2 },
  { id: 'SETTINGS', label: 'Settings', icon: Settings },
];

export const STYLE_DEFINITIONS = {
  TORSTEN: {
    name: "High-Pacing Commentary",
    description: "Aggressive silence removal, random zooms every 8-12s, flashy text overlays.",
    cutThreshold: -30,
    zoomFrequency: "High",
    bRollFrequency: "Low (15%)"
  },
  TESS: {
    name: "Minimalist Educational",
    description: "Moderate pacing, strategic B-roll (20-60%), clean corporate typography.",
    cutThreshold: -40,
    zoomFrequency: "Strategic",
    bRollFrequency: "Dynamic"
  }
};

export const MOCK_TRANSCRIPT_PLACEHOLDER = `In this video, I'm going to show you how to triple your productivity using the FOCUS framework. 
Most people think working harder is the answer, but the data shows that working 50% less can actually double your output if you eliminate distractions. 
I felt trapped in my old job, staring at spreadsheets for 12 hours a day. It was exhausting. 
But then I discovered the 80/20 rule. 
Specifically, 20% of your tasks yield 80% of your results. 
For example, if you make $5,000 a month, likely $4,000 comes from just a few key activities.`;
