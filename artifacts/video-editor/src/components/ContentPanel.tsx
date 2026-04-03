import { useEditorStore } from '../store/editorStore';
import MediaPanel from './panels/MediaPanel';
import TextPanel from './panels/TextPanel';
import FiltersPanel from './panels/FiltersPanel';
import EffectsPanel from './panels/EffectsPanel';
import MusicPanel from './panels/MusicPanel';
import AIPanel from './panels/AIPanel';
import TemplatesPanel from './panels/TemplatesPanel';
import StickersPanel from './panels/StickersPanel';
import SoundsPanel from './panels/SoundsPanel';
import { ActivePanel } from '../types/editor';
import {
  FolderOpen, Type, SlidersHorizontal, Sparkles, ArrowLeftRight,
  Music, Brain, LayoutTemplate, Smile, Volume2
} from 'lucide-react';

const PANEL_TITLES: Record<ActivePanel, { label: string; icon: React.ReactNode }> = {
  media: { label: 'الوسائط', icon: <FolderOpen size={14} /> },
  sounds: { label: 'الأصوات', icon: <Volume2 size={14} /> },
  text: { label: 'النص', icon: <Type size={14} /> },
  filters: { label: 'الفلاتر', icon: <SlidersHorizontal size={14} /> },
  effects: { label: 'التأثيرات والانتقالات', icon: <Sparkles size={14} /> },
  transitions: { label: 'الانتقالات', icon: <ArrowLeftRight size={14} /> },
  music: { label: 'الموسيقى', icon: <Music size={14} /> },
  ai: { label: 'الذكاء الاصطناعي', icon: <Brain size={14} /> },
  templates: { label: 'القوالب', icon: <LayoutTemplate size={14} /> },
  stickers: { label: 'الملصقات', icon: <Smile size={14} /> },
};

const PANELS: Record<ActivePanel, React.ComponentType> = {
  media: MediaPanel,
  sounds: SoundsPanel,
  text: TextPanel,
  filters: FiltersPanel,
  effects: EffectsPanel,
  transitions: EffectsPanel,
  music: MusicPanel,
  ai: AIPanel,
  templates: TemplatesPanel,
  stickers: StickersPanel,
};

export default function ContentPanel() {
  const { activePanel } = useEditorStore();
  const panelInfo = PANEL_TITLES[activePanel];
  const PanelComponent = PANELS[activePanel];

  return (
    <div
      className="flex flex-col w-64 border-l"
      style={{
        background: 'hsl(var(--card))',
        borderColor: 'hsl(var(--border))',
      }}
    >
      {/* Panel Header */}
      <div
        className="flex items-center gap-2 px-3 py-2.5 border-b shrink-0"
        style={{
          borderColor: 'hsl(var(--border))',
          background: 'hsl(var(--secondary) / 0.5)',
        }}
      >
        <span style={{ color: 'hsl(var(--primary))' }}>{panelInfo.icon}</span>
        <span className="text-xs font-semibold">{panelInfo.label}</span>
      </div>

      {/* Panel Content */}
      <div className="flex-1 overflow-hidden">
        <PanelComponent />
      </div>
    </div>
  );
}
