import { create } from 'zustand';
import { Track, Clip, Project, Theme, ActivePanel, MediaItem, TrackType, Keyframe, KeyframeProperty, EasingType } from '../types/editor';

interface EditorState {
  project: Project;
  currentTime: number;
  isPlaying: boolean;
  zoom: number;
  selectedClipId: string | null;
  selectedTrackId: string | null;
  activePanel: ActivePanel;
  theme: Theme;
  isMuted: boolean;
  volume: number;
  history: Project[];
  future: Project[];
  historyIndex: number;
  mediaLibrary: MediaItem[];
  showGrid: boolean;
  snapToGrid: boolean;
  keyframes: Keyframe[];
  
  setCurrentTime: (time: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setZoom: (zoom: number) => void;
  setSelectedClip: (id: string | null) => void;
  setSelectedTrack: (id: string | null) => void;
  setActivePanel: (panel: ActivePanel) => void;
  setTheme: (theme: Theme) => void;
  setMuted: (muted: boolean) => void;
  setVolume: (volume: number) => void;
  
  addTrack: (type: TrackType) => void;
  removeTrack: (trackId: string) => void;
  reorderTrack: (trackId: string, direction: 'up' | 'down') => void;
  toggleTrackMute: (trackId: string) => void;
  toggleTrackLock: (trackId: string) => void;
  toggleTrackVisible: (trackId: string) => void;
  toggleTrackSolo: (trackId: string) => void;
  moveClipToTrack: (clipId: string, fromTrackId: string, toTrackId: string) => void;
  
  addClip: (trackId: string, clip: Omit<Clip, 'id'>) => void;
  removeClip: (clipId: string) => void;
  updateClip: (clipId: string, updates: Partial<Clip>) => void;
  splitClip: (clipId: string, atTime: number) => void;
  reverseClip: (clipId: string) => void;
  mergeClips: (clipId1: string, clipId2: string) => void;
  duplicateClip: (clipId: string) => void;
  
  addKeyframe: (clipId: string, property: KeyframeProperty, time: number, value: number, easing?: EasingType) => void;
  removeKeyframe: (keyframeId: string) => void;
  updateKeyframe: (keyframeId: string, updates: Partial<Keyframe>) => void;
  getKeyframesForClip: (clipId: string) => Keyframe[];
  getInterpolatedValue: (clipId: string, property: KeyframeProperty, time: number, defaultValue: number) => number;
  
  addMediaItem: (item: MediaItem) => void;
  
  updateProjectName: (name: string) => void;
  setProjectDuration: (duration: number) => void;
  
  undo: () => void;
  redo: () => void;
  
  toggleGrid: () => void;
  toggleSnap: () => void;
  newProject: () => void;
}

const TRACK_COLORS: Record<TrackType, string> = {
  video: '#7c3aed',
  audio: '#059669',
  text: '#d97706',
  effect: '#dc2626',
  image: '#2563eb',
};

const createDefaultProject = (): Project => ({
  id: 'project-1',
  name: 'مشروع جديد',
  duration: 60,
  fps: 30,
  width: 1920,
  height: 1080,
  tracks: [
    {
      id: 'track-video-1',
      type: 'video',
      name: 'فيديو 1',
      clips: [],
      muted: false,
      locked: false,
      height: 60,
      visible: true,
      solo: false,
    },
    {
      id: 'track-audio-1',
      type: 'audio',
      name: 'صوت 1',
      clips: [],
      muted: false,
      locked: false,
      height: 50,
      visible: true,
      solo: false,
    },
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
});

const generateId = () => Math.random().toString(36).substr(2, 9);

const MAX_HISTORY = 50;

function withHistory(state: EditorState, nextProject: Project) {
  const history = [...state.history, state.project].slice(-MAX_HISTORY);
  return {
    project: nextProject,
    history,
    future: [],
    historyIndex: history.length - 1,
  };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function applyEasing(t: number, easing: EasingType): number {
  switch (easing) {
    case 'ease-in': return t * t;
    case 'ease-out': return t * (2 - t);
    case 'ease-in-out': return easeInOut(t);
    case 'bounce': return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    case 'elastic': {
      const c4 = (2 * Math.PI) / 3;
      return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    }
    default: return t;
  }
}

export const useEditorStore = create<EditorState>((set, get) => ({
  project: createDefaultProject(),
  currentTime: 0,
  isPlaying: false,
  zoom: 1,
  selectedClipId: null,
  selectedTrackId: null,
  activePanel: 'media',
  theme: 'dark',
  isMuted: false,
  volume: 100,
  history: [],
  future: [],
  historyIndex: -1,
  mediaLibrary: [],
  showGrid: true,
  snapToGrid: true,
  keyframes: [],

  setCurrentTime: (time) => set({ currentTime: Math.max(0, time) }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setZoom: (zoom) => set({ zoom: Math.max(0.1, Math.min(10, zoom)) }),
  setSelectedClip: (selectedClipId) => set({ selectedClipId }),
  setSelectedTrack: (selectedTrackId) => set({ selectedTrackId }),
  setActivePanel: (activePanel) => set({ activePanel }),
  setTheme: (theme) => set({ theme }),
  setMuted: (isMuted) => set({ isMuted }),
  setVolume: (volume) => set({ volume }),

  addTrack: (type) => set((state) => {
    const trackCount = state.project.tracks.filter(t => t.type === type).length + 1;
    const trackNames: Record<TrackType, string> = {
      video: 'فيديو',
      audio: 'صوت',
      text: 'نص',
      effect: 'تأثير',
      image: 'صورة',
    };
    const newTrack: Track = {
      id: `track-${type}-${generateId()}`,
      type,
      name: `${trackNames[type]} ${trackCount}`,
      clips: [],
      muted: false,
      locked: false,
      height: type === 'audio' ? 50 : 60,
      visible: true,
      solo: false,
    };
    const nextProject = {
      ...state.project,
      tracks: [newTrack, ...state.project.tracks],
    };
    return withHistory(state, nextProject);
  }),

  removeTrack: (trackId) => set((state) => {
    const nextProject = {
      ...state.project,
      tracks: state.project.tracks.filter(t => t.id !== trackId),
    };
    return withHistory(state, nextProject);
  }),

  reorderTrack: (trackId, direction) => set((state) => {
    const tracks = [...state.project.tracks];
    const idx = tracks.findIndex(t => t.id === trackId);
    if (idx === -1) return {};
    const newIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (newIdx < 0 || newIdx >= tracks.length) return {};
    [tracks[idx], tracks[newIdx]] = [tracks[newIdx], tracks[idx]];
    return withHistory(state, { ...state.project, tracks });
  }),

  toggleTrackMute: (trackId) => set((state) => ({
    project: {
      ...state.project,
      tracks: state.project.tracks.map(t =>
        t.id === trackId ? { ...t, muted: !t.muted } : t
      ),
    }
  })),

  toggleTrackLock: (trackId) => set((state) => ({
    project: {
      ...state.project,
      tracks: state.project.tracks.map(t =>
        t.id === trackId ? { ...t, locked: !t.locked } : t
      ),
    }
  })),

  toggleTrackVisible: (trackId) => set((state) => ({
    project: {
      ...state.project,
      tracks: state.project.tracks.map(t =>
        t.id === trackId ? { ...t, visible: t.visible === false ? true : false } : t
      ),
    }
  })),

  toggleTrackSolo: (trackId) => set((state) => ({
    project: {
      ...state.project,
      tracks: state.project.tracks.map(t =>
        t.id === trackId ? { ...t, solo: !t.solo } : t
      ),
    }
  })),

  moveClipToTrack: (clipId, fromTrackId, toTrackId) => set((state) => {
    if (fromTrackId === toTrackId) return state;
    let clipToMove: Clip | undefined;
    const tracks = state.project.tracks.map(t => {
      if (t.id === fromTrackId) {
        clipToMove = t.clips.find(c => c.id === clipId);
        return { ...t, clips: t.clips.filter(c => c.id !== clipId) };
      }
      return t;
    });
    if (!clipToMove) return state;
    const finalTracks = tracks.map(t => {
      if (t.id === toTrackId) {
        return { ...t, clips: [...t.clips, { ...clipToMove!, color: TRACK_COLORS[t.type] }] };
      }
      return t;
    });
    return withHistory(state, { ...state.project, tracks: finalTracks });
  }),

  addClip: (trackId, clipData) => set((state) => {
    const track = state.project.tracks.find(t => t.id === trackId);
    if (!track) return state;
    const newClip: Clip = {
      ...clipData,
      id: `clip-${generateId()}`,
      color: TRACK_COLORS[clipData.type],
      scaleX: clipData.scaleX ?? 1,
      scaleY: clipData.scaleY ?? 1,
      rotation: clipData.rotation ?? 0,
      x: clipData.x ?? 0,
      y: clipData.y ?? 0,
      opacity: clipData.opacity ?? 100,
    };
    const nextProject = {
      ...state.project,
      tracks: state.project.tracks.map(t =>
        t.id === trackId ? { ...t, clips: [...t.clips, newClip] } : t
      ),
    };
    return withHistory(state, nextProject);
  }),

  removeClip: (clipId) => set((state) => {
    const nextProject = {
      ...state.project,
      tracks: state.project.tracks.map(t => ({
        ...t,
        clips: t.clips.filter(c => c.id !== clipId),
      })),
    };
    return withHistory(state, nextProject);
  }),

  updateClip: (clipId, updates) => set((state) => {
    const nextProject = {
      ...state.project,
      tracks: state.project.tracks.map(t => ({
        ...t,
        clips: t.clips.map(c => c.id === clipId ? { ...c, ...updates } : c),
      })),
    };
    return { ...withHistory(state, nextProject) };
  }),

  splitClip: (clipId, atTime) => set((state) => {
    let targetClip: Clip | undefined;
    let targetTrackId: string | undefined;
    
    for (const track of state.project.tracks) {
      const clip = track.clips.find(c => c.id === clipId);
      if (clip && atTime > clip.startTime && atTime < clip.startTime + clip.duration) {
        targetClip = clip;
        targetTrackId = track.id;
        break;
      }
    }
    
    if (!targetClip || !targetTrackId) return state;
    
    const splitPoint = atTime - targetClip.startTime;
    const clip1: Clip = { ...targetClip, duration: splitPoint };
    const clip2: Clip = {
      ...targetClip,
      id: `clip-${generateId()}`,
      startTime: atTime,
      duration: targetClip.duration - splitPoint,
    };
    
    const nextProject = {
      ...state.project,
      tracks: state.project.tracks.map(t =>
        t.id === targetTrackId
          ? { ...t, clips: t.clips.filter(c => c.id !== clipId).concat([clip1, clip2]) }
          : t
      ),
    };
    return withHistory(state, nextProject);
  }),

  reverseClip: (clipId) => set((state) => {
    const nextProject = {
      ...state.project,
      tracks: state.project.tracks.map(t => ({
        ...t,
        clips: t.clips.map(c => c.id === clipId ? { ...c, reversed: !c.reversed } : c),
      })),
    };
    return withHistory(state, nextProject);
  }),

  duplicateClip: (clipId) => set((state) => {
    let foundClip: Clip | undefined;
    let foundTrackId: string | undefined;
    for (const track of state.project.tracks) {
      const clip = track.clips.find(c => c.id === clipId);
      if (clip) { foundClip = clip; foundTrackId = track.id; break; }
    }
    if (!foundClip || !foundTrackId) return state;
    const newClip: Clip = {
      ...foundClip,
      id: `clip-${generateId()}`,
      startTime: foundClip.startTime + foundClip.duration,
    };
    const nextProject = {
      ...state.project,
      tracks: state.project.tracks.map(t =>
        t.id === foundTrackId ? { ...t, clips: [...t.clips, newClip] } : t
      ),
    };
    return withHistory(state, nextProject);
  }),

  mergeClips: (clipId1, clipId2) => set((state) => {
    let merged = false;
    const tracks = state.project.tracks.map(track => {
      const c1 = track.clips.find(c => c.id === clipId1);
      const c2 = track.clips.find(c => c.id === clipId2);
      if (!c1 || !c2) return track;
      const [first, second] = c1.startTime <= c2.startTime ? [c1, c2] : [c2, c1];
      const mergedClip: Clip = {
        ...first,
        duration: second.startTime + second.duration - first.startTime,
      };
      merged = true;
      return {
        ...track,
        clips: track.clips.filter(c => c.id !== clipId1 && c.id !== clipId2).concat([mergedClip]),
      };
    });
    if (!merged) return state;
    return withHistory(state, { ...state.project, tracks });
  }),

  addKeyframe: (clipId, property, time, value, easing = 'linear') => set((state) => {
    const existing = state.keyframes.find(
      kf => kf.clipId === clipId && kf.property === property && Math.abs(kf.time - time) < 0.05
    );
    if (existing) {
      return {
        keyframes: state.keyframes.map(kf =>
          kf.id === existing.id ? { ...kf, value, easing } : kf
        ),
      };
    }
    const newKf: Keyframe = {
      id: `kf-${generateId()}`,
      clipId,
      property,
      time,
      value,
      easing,
    };
    return { keyframes: [...state.keyframes, newKf] };
  }),

  removeKeyframe: (keyframeId) => set((state) => ({
    keyframes: state.keyframes.filter(kf => kf.id !== keyframeId),
  })),

  updateKeyframe: (keyframeId, updates) => set((state) => ({
    keyframes: state.keyframes.map(kf =>
      kf.id === keyframeId ? { ...kf, ...updates } : kf
    ),
  })),

  getKeyframesForClip: (clipId) => {
    return get().keyframes.filter(kf => kf.clipId === clipId);
  },

  getInterpolatedValue: (clipId, property, time, defaultValue) => {
    const kfs = get().keyframes
      .filter(kf => kf.clipId === clipId && kf.property === property)
      .sort((a, b) => a.time - b.time);
    
    if (kfs.length === 0) return defaultValue;
    if (kfs.length === 1) return kfs[0].value;
    if (time <= kfs[0].time) return kfs[0].value;
    if (time >= kfs[kfs.length - 1].time) return kfs[kfs.length - 1].value;
    
    for (let i = 0; i < kfs.length - 1; i++) {
      if (time >= kfs[i].time && time <= kfs[i + 1].time) {
        const t = (time - kfs[i].time) / (kfs[i + 1].time - kfs[i].time);
        const easedT = applyEasing(t, kfs[i].easing);
        return lerp(kfs[i].value, kfs[i + 1].value, easedT);
      }
    }
    return defaultValue;
  },

  addMediaItem: (item) => set((state) => ({
    mediaLibrary: [...state.mediaLibrary, item],
  })),

  updateProjectName: (name) => set((state) => ({
    project: { ...state.project, name },
  })),

  setProjectDuration: (duration) => set((state) => ({
    project: { ...state.project, duration },
  })),

  undo: () => set((state) => {
    if (state.history.length === 0) return state;
    const prev = state.history[state.history.length - 1];
    return {
      project: prev,
      history: state.history.slice(0, -1),
      future: [state.project, ...state.future].slice(0, MAX_HISTORY),
      historyIndex: state.history.length - 2,
    };
  }),

  redo: () => set((state) => {
    if (state.future.length === 0) return state;
    const next = state.future[0];
    return {
      project: next,
      history: [...state.history, state.project].slice(-MAX_HISTORY),
      future: state.future.slice(1),
      historyIndex: state.history.length,
    };
  }),
  
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  toggleSnap: () => set((state) => ({ snapToGrid: !state.snapToGrid })),

  newProject: () => set({
    project: createDefaultProject(),
    currentTime: 0,
    isPlaying: false,
    selectedClipId: null,
    selectedTrackId: null,
    history: [],
    future: [],
    historyIndex: -1,
    keyframes: [],
  }),
}));
