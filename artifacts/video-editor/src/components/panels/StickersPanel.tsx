import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useEditorStore } from '../../store/editorStore';

const STICKER_CATEGORIES = {
  'تعبيرات': ['😀','😂','🥹','😍','🤩','😎','🥳','😱','🤔','💀','🔥','⭐','💯','❤️','💜','🎉','🎊','🏆','🌟','✨'],
  'رموز': ['❤️','🔥','⭐','✅','❌','✨','💫','🌈','🎯','🎪','🎭','🎬','📽️','🎞️','🎥','📱','💻','🖥️','📸','🎤'],
  'حيوانات': ['🦁','🐯','🐻','🦊','🐺','🦋','🦄','🐉','🦅','🐬','🐬','🌸','🌺','🌻','🌹','🍎','🍓','🍕','🍔','🍰'],
  'رياضة': ['⚽','🏀','🎾','⚾','🏈','🏐','🎱','🏓','🏸','🥊','🏆','🥇','🎮','🕹️','🎲','🎯','🎳','🏋️','🤸','⛷️'],
  'طبيعة': ['🌅','🌄','🌊','🌋','🏔️','🌲','🌴','🌵','🌸','🌺','☀️','🌙','⭐','⛅','🌈','❄️','🌊','💧','🌿','🍃'],
  'مشاعر': ['💖','💝','💘','💗','💓','💞','💕','❣️','❤️‍🔥','🤍','🖤','💛','💚','💙','💜','🧡','❤️','💔','💟','💌'],
};

export default function StickersPanel() {
  const [activeCategory, setActiveCategory] = useState('تعبيرات');
  const { addClip, project, currentTime } = useEditorStore();

  const addSticker = (emoji: string) => {
    const track = project.tracks.find(t => t.type === 'text') || project.tracks[0];
    if (!track) return;
    addClip(track.id, {
      type: 'text',
      name: `ملصق ${emoji}`,
      startTime: currentTime,
      duration: 3,
      color: '#d97706',
      text: emoji,
      fontSize: 60,
    });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Category Tabs */}
      <div className="p-2 border-b overflow-x-auto" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="flex gap-1">
          {Object.keys(STICKER_CATEGORIES).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="shrink-0 px-2 py-1 rounded text-[10px] transition-all"
              style={activeCategory === cat ? {
                background: 'hsl(var(--primary))',
                color: 'hsl(var(--primary-foreground))',
              } : {
                background: 'hsl(var(--secondary))',
                color: 'hsl(var(--muted-foreground))',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
        <div className="grid grid-cols-5 gap-1">
          {STICKER_CATEGORIES[activeCategory as keyof typeof STICKER_CATEGORIES]?.map((sticker, i) => (
            <button
              key={i}
              onClick={() => addSticker(sticker)}
              className="aspect-square rounded-lg flex items-center justify-center text-2xl transition-all hover:scale-110 hover:bg-white/10"
              style={{ background: 'hsl(var(--secondary))' }}
              title="اضغط للإضافة للخط الزمني"
            >
              {sticker}
            </button>
          ))}
        </div>
        <p className="text-center text-[10px] text-[hsl(var(--muted-foreground))] mt-3">
          انقر على أي ملصق لإضافته للخط الزمني
        </p>
      </div>
    </div>
  );
}
