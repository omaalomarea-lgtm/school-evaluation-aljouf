export type SlideType =
  | 'hero'
  | 'roadmap'
  | 'domain'
  | 'golden'
  | 'closing';

export interface QuestionItem {
  id: number;
  question: string;
  insight: string;
}

export interface GoldenKeyItem {
  id: number;
  title: string;
  description: string;
}

export interface RoadmapStat {
  number: string;
  label: string;
  targetSlide: number;
}

export interface SlideData {
  id: number;
  type: SlideType;
  navTitle: string;
  navSubtitle: string;
  title: string;
  subtitle?: string;
  domainNumber?: string;
  questions?: QuestionItem[];
  gridLayout?: 'grid-5' | 'grid-3-horizontal' | 'grid-7' | 'grid-2x2';
  goldenKeys?: GoldenKeyItem[];
  roadmapStats?: RoadmapStat[];
}
