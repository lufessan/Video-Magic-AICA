export type Theme = 'dark' | 'light' | 'sunset' | 'neon';

export type TrackType = 'video' | 'audio' | 'text' | 'effect' | 'image';

export interface Clip {
  id: string;
  type: TrackType;
  name: string;
  startTime: number;
  duration: number;
  src?: string;
  color: string;
  volume?: number;
  opacity?: number;
  speed?: number;
  filters?: string[];
  transition?: string;
  text?: string;
  fontSize?: number;
  fontColor?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  audioMuted?: boolean;
  reversed?: boolean;
  flippedX?: boolean;
  url?: string;
  trimStart?: number;
}

export interface Track {
  id: string;
  type: TrackType;
  name: string;
  clips: Clip[];
  muted?: boolean;
  locked?: boolean;
  height: number;
}

export interface Project {
  id: string;
  name: string;
  duration: number;
  fps: number;
  width: number;
  height: number;
  tracks: Track[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Filter {
  id: string;
  name: string;
  nameAr: string;
  cssFilter: string;
  thumbnail: string;
  category: string;
}

export interface Transition {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
  duration: number;
}

export interface Effect {
  id: string;
  name: string;
  nameAr: string;
  icon: string;
  category: string;
}

export interface TextTemplate {
  id: string;
  name: string;
  nameAr: string;
  style: React.CSSProperties;
  animation?: string;
}

export interface AIFeature {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  icon: string;
  status: 'ready' | 'processing' | 'done' | 'error';
  progress?: number;
}

export interface MediaItem {
  id: string;
  type: 'video' | 'audio' | 'image';
  name: string;
  url: string;
  duration?: number;
  thumbnail?: string;
  source: 'local' | 'pexels' | 'freesound' | 'web' | 'generated';
}

export interface Template {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  thumbnail: string;
  width: number;
  height: number;
  duration: number;
}

export type ActivePanel = 
  | 'media' 
  | 'text' 
  | 'effects' 
  | 'transitions' 
  | 'filters' 
  | 'music'
  | 'sounds'
  | 'ai' 
  | 'templates'
  | 'stickers';

export type MediaSource = 'local' | 'pexels' | 'freesound' | 'web' | 'generated';

export type MenuType = 'file' | 'edit' | 'view' | 'effects' | 'audio' | 'text' | 'export' | null;
