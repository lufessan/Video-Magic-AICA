import { useEditorStore } from '../store/editorStore';
import { ActivePanel } from '../types/editor';
import {
  FolderOpen, Type, Sparkles, ArrowLeftRight, SlidersHorizontal,
  Music, Brain, LayoutTemplate, Smile, Volume2
} from 'lucide-react';

const PANELS: { id: ActivePanel; label: string; icon: React.ReactNode; badge?: string }[] = [
  { id: 'media', label: 'وسائط', icon: <FolderOpen size={18} /> },
  { id: 'sounds', label: 'أصوات', icon: <Volume2 size={18} />, badge: '🔊' },
  { id: 'text', label: 'نص', icon: <Type size={18} /> },
  { id: 'filters', label: 'فلاتر', icon: <SlidersHorizontal size={18} /> },
  { id: 'effects', label: 'تأثيرات', icon: <Sparkles size={18} /> },
  { id: 'transitions', label: 'انتقالات', icon: <ArrowLeftRight size={18} /> },
  { id: 'music', label: 'موسيقى', icon: <Music size={18} /> },
  { id: 'stickers', label: 'ملصقات', icon: <Smile size={18} /> },
  { id: 'templates', label: 'قوالب', icon: <LayoutTemplate size={18} /> },
  { id: 'ai', label: 'ذكاء', icon: <Brain size={18} />, badge: 'AI' },
];

export default function LeftSidebar() {
  const { activePanel, setActivePanel } = useEditorStore();

  return (
    <div
      className="flex flex-col w-16 border-l py-2 gap-0.5 overflow-y-auto"
      style={{
        background: 'hsl(var(--card))',
        borderColor: 'hsl(var(--border))',
        boxShadow: '-2px 0 8px rgba(0,0,0,0.2)',
      }}
    >
      {PANELS.map((panel) => (
        <div key={panel.id} className="relative px-1">
          <button
            title={panel.label}
            onClick={() => setActivePanel(panel.id)}
            className="w-full flex flex-col items-center gap-1 py-2 rounded-xl transition-all duration-200 group relative"
            style={activePanel === panel.id ? {
              background: 'hsl(var(--primary) / 0.15)',
              boxShadow: '0 0 12px hsl(var(--primary) / 0.2)',
            } : {}}
          >
            {/* Active indicator */}
            {activePanel === panel.id && (
              <div
                className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r-full"
                style={{ background: 'hsl(var(--primary))' }}
              />
            )}

            <span
              className="transition-all duration-200"
              style={activePanel === panel.id ? {
                color: 'hsl(var(--primary))',
                filter: 'drop-shadow(0 0 6px hsl(var(--primary)))',
              } : { color: 'hsl(var(--muted-foreground))' }}
            >
              {panel.icon}
            </span>
            <span
              className="text-[9px] font-medium leading-none transition-colors"
              style={{ color: activePanel === panel.id ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }}
            >
              {panel.label}
            </span>

            {/* Badge */}
            {panel.badge && panel.id !== 'sounds' && (
              <span
                className="absolute top-1 left-1 text-[7px] font-bold px-1 rounded"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  color: 'white',
                }}
              >
                {panel.badge}
              </span>
            )}
          </button>
        </div>
      ))}
    </div>
  );
}
