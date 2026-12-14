export interface FeaturedProject {
  id: string;
  title: string;
  description: string;
  features: string[];
  image?: string;
  url?: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'steezyco',
    title: 'Steezyco / FPL Predictor',
    description:
      'An AI-powered Fantasy Premier League team generator that uses football data to create team recommendations, strategic formations and upcoming gameweek predictions.',
    features: ['Sports Analytics', 'Data Processing', 'Team Predictions', 'Web Application'],
    image: publicAsset('images/FPL Predictor.webp'),
    url: 'https://steezyco.com/',
  },
  {
    id: 'bibox',
    title: 'BiBox',
    description:
      'A business intelligence solutions website focused on data analysis, dashboard design, scalable architecture and consulting for organisations and SMMEs.',
    features: ['Business Intelligence', 'Data Analytics', 'Dashboard Solutions', 'Web Development'],
    image: publicAsset('images/bibox.webp'),
    url: 'https://bibox.co.za/',
  },
  {
    id: 'siyaphi',
    title: 'SIYAPHI',
    description:
      'An upcoming South African public transport technology platform exploring GPS journey tracking, route validation and commuter mobility solutions.',
    features: ['GPS Tracking', 'Route Analysis', 'Transport Technology', 'Mobile Development'],
  },
];
import { publicAsset } from '@/lib/publicAsset';