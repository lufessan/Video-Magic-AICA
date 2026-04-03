import { useState, useRef, useEffect } from 'react';
import { useEditorStore } from '../store/editorStore';
import { MenuType, Theme, TrackType } from '../types/editor';
import ExportModal from './ExportModal';
import {
  Film, Edit3, Eye, Sparkles, Music, Type, Download,
  Save, FolderOpen, Plus, Undo, Redo, Copy, Scissors,
  Clipboard, Sun, Moon, Zap,
  ChevronDown, FileVideo, Share2,
  Grid3X3, Magnet, Volume2, VolumeX,
} from 'lucide-react';

const THEMES: { id: Theme; label: string; icon: React.ReactNode }[] = [
  { id: 'dark', label: 'داكن فاخر', icon: <Moon size={14} /> },
  { id: 'light', label: 'فاتح نظيف', icon: <Sun size={14} /> },
  { id: 'sunset', label: 'غروب الشمس', icon: <span>🌅</span> },
  { id: 'neon', label: 'نيون سيبراني', icon: <Zap size={14} /> },
];

interface MenuItemDef {
  label: string;
  shortcut?: string;
  icon?: React.ReactNode;
  divider?: boolean;
  action?: () => void;
  disabled?: boolean;
}

export default function TopMenuBar() {
  const { theme, setTheme, project, updateProjectName, showGrid, toggleGrid, snapToGrid, toggleSnap, isMuted, setMuted } = useEditorStore();
  const [activeMenu, setActiveMenu] = useState<MenuType>(null);
  const [editingName, setEditingName] = useState(false);
  const [projectName, setProjectName] = useState(project.name);
  const [notification, setNotification] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const loadFileInputRef = useRef<HTMLInputElement>(null);
  const mediaFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setProjectName(project.name);
  }, [project.name]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 's') { e.preventDefault(); handleSave(); }
        if (e.key === 'o') { e.preventDefault(); handleLoadProject(); }
        if (e.key === 'z') { e.preventDefault(); useEditorStore.getState().undo(); }
        if (e.key === 'y') { e.preventDefault(); useEditorStore.getState().redo(); }
        if (e.key === '=') { e.preventDefault(); useEditorStore.getState().setZoom(useEditorStore.getState().zoom * 1.2); }
        if (e.key === '-') { e.preventDefault(); useEditorStore.getState().setZoom(useEditorStore.getState().zoom / 1.2); }
        if (e.key === '0') { e.preventDefault(); useEditorStore.getState().setZoom(1); }
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const { selectedClipId, removeClip } = useEditorStore.getState();
        if (selectedClipId && document.activeElement === document.body) {
          removeClip(selectedClipId);
        }
      }
      if (e.key === ' ' && document.activeElement === document.body) {
        e.preventDefault();
        const { isPlaying, setIsPlaying } = useEditorStore.getState();
        setIsPlaying(!isPlaying);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 2500);
  };

  const handleSave = () => {
    const state = useEditorStore.getState();
    const json = JSON.stringify({ project: state.project, theme: state.theme }, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.project.name || 'مشروع'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification('تم حفظ المشروع بنجاح ✓');
  };

  const handleExport = () => {
    setShowExportModal(true);
    setActiveMenu(null);
  };

  const handleExportInfo = () => {
    const state = useEditorStore.getState();
    const lines = [
      `اسم المشروع: ${state.project.name}`,
      `المدة: ${state.project.duration} ثانية`,
      `الدقة: ${state.project.width}×${state.project.height}`,
      `الطبقات: ${state.project.tracks.length}`,
      '',
      ...state.project.tracks.map(t =>
        `طبقة "${t.name}" (${t.type}): ${t.clips.length} مقطع\n` +
        t.clips.map(c => `  - ${c.name}: ${c.startTime.toFixed(1)}s → ${(c.startTime + c.duration).toFixed(1)}s`).join('\n')
      ),
    ];
    const text = lines.join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.project.name || 'مشروع'}-تقرير.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLoadProject = () => {
    setActiveMenu(null);
    setTimeout(() => {
      loadFileInputRef.current?.click();
    }, 50);
  };

  const handleLoadFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (data.project) {
          useEditorStore.setState({ project: data.project });
          if (data.theme) useEditorStore.setState({ theme: data.theme });
          showNotification('تم تحميل المشروع بنجاح ✓');
        } else {
          alert('ملف المشروع غير صالح - لا يحتوي على بيانات مشروع');
        }
      } catch {
        alert('ملف غير صالح - تأكد من أنه ملف JSON صحيح');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleImportMedia = () => {
    setActiveMenu(null);
    setTimeout(() => {
      mediaFileInputRef.current?.click();
    }, 50);
  };

  const handleMediaFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const { addMediaItem } = useEditorStore.getState();
    Array.from(files).forEach(file => {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'image';
      addMediaItem({
        id: Math.random().toString(36).substr(2, 9),
        type,
        name: file.name,
        url,
        source: 'local',
        thumbnail: type === 'image' ? url : undefined,
      });
    });
    showNotification(`تم استيراد ${files.length} ملف ✓`);
    e.target.value = '';
  };

  const handleNewProject = () => {
    if (!window.confirm('هل تريد إنشاء مشروع جديد؟ ستفقد التغييرات غير المحفوظة.')) return;
    useEditorStore.setState({
      project: {
        id: `project-${Date.now()}`,
        name: 'مشروع جديد',
        duration: 60,
        fps: 30,
        width: 1920,
        height: 1080,
        tracks: [
          { id: `track-video-${Date.now()}`, type: 'video', name: 'فيديو 1', clips: [], muted: false, locked: false, height: 60 },
          { id: `track-audio-${Date.now()}`, type: 'audio', name: 'صوت 1', clips: [], muted: false, locked: false, height: 50 },
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      currentTime: 0,
      selectedClipId: null,
      isPlaying: false,
    });
    showNotification('تم إنشاء مشروع جديد ✓');
  };

  const menus: { id: MenuType; label: string; icon: React.ReactNode; items: MenuItemDef[] }[] = [
    {
      id: 'file',
      label: 'ملف',
      icon: <Film size={14} />,
      items: [
        { label: 'مشروع جديد', shortcut: 'Ctrl+N', icon: <Plus size={12} />, action: handleNewProject },
        { label: 'فتح مشروع', shortcut: 'Ctrl+O', icon: <FolderOpen size={12} />, action: handleLoadProject },
        { divider: true, label: '' },
        { label: 'حفظ المشروع', shortcut: 'Ctrl+S', icon: <Save size={12} />, action: handleSave },
        { label: 'تصدير تقرير', icon: <FileVideo size={12} />, action: handleExportInfo },
        { divider: true, label: '' },
        { label: 'استيراد وسائط', icon: <FolderOpen size={12} />, action: handleImportMedia },
      ]
    },
    {
      id: 'edit',
      label: 'تحرير',
      icon: <Edit3 size={14} />,
      items: [
        { label: 'تراجع', shortcut: 'Ctrl+Z', icon: <Undo size={12} />, action: () => useEditorStore.getState().undo() },
        { label: 'إعادة', shortcut: 'Ctrl+Y', icon: <Redo size={12} />, action: () => useEditorStore.getState().redo() },
        { divider: true, label: '' },
        { label: 'نسخ مقطع', shortcut: 'Ctrl+C', icon: <Copy size={12} />, action: () => {
          const { selectedClipId, project } = useEditorStore.getState();
          if (!selectedClipId) return;
          for (const track of project.tracks) {
            const clip = track.clips.find(c => c.id === selectedClipId);
            if (clip) {
              (window as unknown as Record<string, unknown>).__copiedClip = { ...clip };
              showNotification('تم نسخ المقطع ✓');
              break;
            }
          }
        }},
        { label: 'لصق مقطع', shortcut: 'Ctrl+V', icon: <Clipboard size={12} />, action: () => {
          const copied = (window as unknown as Record<string, unknown>).__copiedClip as { type: TrackType; name: string; duration: number; color: string; startTime: number } | undefined;
          if (!copied) return;
          const { project, addClip, currentTime } = useEditorStore.getState();
          const track = project.tracks.find(t => t.type === copied.type) || project.tracks[0];
          if (track) {
            addClip(track.id, { ...copied, startTime: currentTime, name: `${copied.name} (نسخة)` });
            showNotification('تم لصق المقطع ✓');
          }
        }},
        { divider: true, label: '' },
        { label: 'حذف المقطع المحدد', shortcut: 'Delete', icon: <Scissors size={12} />, action: () => {
          const { selectedClipId, removeClip } = useEditorStore.getState();
          if (selectedClipId) removeClip(selectedClipId);
        }},
        { label: 'تحديد الكل', shortcut: 'Ctrl+A', action: () => {
          const { project, setSelectedClip, setSelectedTrack } = useEditorStore.getState();
          const firstTrack = project.tracks.find(t => t.clips.length > 0);
          if (firstTrack) {
            setSelectedTrack(firstTrack.id);
            const firstClip = firstTrack.clips.reduce((a, b) => a.startTime < b.startTime ? a : b, firstTrack.clips[0]);
            if (firstClip) setSelectedClip(firstClip.id);
          }
        }},
      ]
    },
    {
      id: 'view',
      label: 'عرض',
      icon: <Eye size={14} />,
      items: [
        { label: showGrid ? 'إخفاء الشبكة' : 'إظهار الشبكة', shortcut: 'Ctrl+\'', icon: <Grid3X3 size={12} />, action: toggleGrid },
        { label: snapToGrid ? 'إلغاء المحاذاة' : 'تفعيل المحاذاة', shortcut: 'Ctrl+\\', icon: <Magnet size={12} />, action: toggleSnap },
        { divider: true, label: '' },
        { label: 'تكبير الخط الزمني', shortcut: 'Ctrl+=', action: () => useEditorStore.getState().setZoom(useEditorStore.getState().zoom * 1.2) },
        { label: 'تصغير الخط الزمني', shortcut: 'Ctrl+-', action: () => useEditorStore.getState().setZoom(useEditorStore.getState().zoom / 1.2) },
        { label: 'حجم افتراضي', shortcut: 'Ctrl+0', action: () => useEditorStore.getState().setZoom(1) },
        { divider: true, label: '' },
        ...THEMES.map(t => ({
          label: t.label,
          icon: t.icon,
          action: () => setTheme(t.id),
          disabled: theme === t.id,
        })),
      ]
    },
    {
      id: 'effects',
      label: 'تأثيرات',
      icon: <Sparkles size={14} />,
      items: [
        { label: 'مكتبة الفلاتر', action: () => useEditorStore.getState().setActivePanel('filters') },
        { label: 'الانتقالات', action: () => useEditorStore.getState().setActivePanel('transitions') },
        { label: 'المؤثرات البصرية', action: () => useEditorStore.getState().setActivePanel('effects') },
        { label: 'الملصقات', action: () => useEditorStore.getState().setActivePanel('stickers') },
        { divider: true, label: '' },
        { label: 'إزالة الخلفية (ذكاء اصطناعي)', icon: <Sparkles size={12} />, action: () => useEditorStore.getState().setActivePanel('ai') },
      ]
    },
    {
      id: 'audio',
      label: 'صوت',
      icon: <Music size={14} />,
      items: [
        { label: isMuted ? 'تفعيل الصوت' : 'كتم الصوت', icon: isMuted ? <Volume2 size={12} /> : <VolumeX size={12} />, action: () => setMuted(!isMuted) },
        { divider: true, label: '' },
        { label: 'مكتبة الموسيقى المجانية', action: () => useEditorStore.getState().setActivePanel('music') },
        { label: 'إضافة صوت', action: handleImportMedia },
        { divider: true, label: '' },
        { label: 'تحويل نص لصوت (TTS)', action: () => useEditorStore.getState().setActivePanel('ai') },
        { label: 'البحث عن موسيقى', action: () => useEditorStore.getState().setActivePanel('ai') },
        { label: 'التعرف على الكلام', action: () => useEditorStore.getState().setActivePanel('ai') },
      ]
    },
    {
      id: 'text',
      label: 'نص',
      icon: <Type size={14} />,
      items: [
        { label: 'إضافة نص', action: () => useEditorStore.getState().setActivePanel('text') },
        { label: 'قوالب النص', action: () => useEditorStore.getState().setActivePanel('text') },
        { label: 'الملصقات والرموز', action: () => useEditorStore.getState().setActivePanel('stickers') },
        { divider: true, label: '' },
        { label: 'ترجمة النص (ذكاء اصطناعي)', icon: <Sparkles size={12} />, action: () => useEditorStore.getState().setActivePanel('ai') },
        { label: 'التعرف التلقائي على الكلام', action: () => useEditorStore.getState().setActivePanel('ai') },
      ]
    },
    {
      id: 'export',
      label: 'تصدير',
      icon: <Download size={14} />,
      items: [
        { label: 'حفظ المشروع (.json)', icon: <Save size={12} />, action: handleSave },
        { label: 'فتح مشروع محفوظ', icon: <FolderOpen size={12} />, action: handleLoadProject },
        { divider: true, label: '' },
        { label: 'تصدير تقرير المشروع', icon: <FileVideo size={12} />, action: handleExport },
        { divider: true, label: '' },
        { label: 'مشاركة (نسخ رابط)', icon: <Share2 size={12} />, action: () => {
          navigator.clipboard.writeText(window.location.href).then(() => showNotification('تم نسخ الرابط ✓'));
        }},
      ]
    },
  ];

  const handleMenuClick = (menuId: MenuType) => {
    setActiveMenu(activeMenu === menuId ? null : menuId);
  };

  const handleItemClick = (item: MenuItemDef) => {
    if (item.disabled) return;
    setActiveMenu(null);
    item.action?.();
  };

  return (
    <>
    {/* Hidden file inputs - persistent refs for reliable browser dialog opening */}
    <input
      ref={loadFileInputRef}
      type="file"
      accept=".json"
      className="hidden"
      onChange={handleLoadFileChange}
    />
    <input
      ref={mediaFileInputRef}
      type="file"
      accept="video/*,audio/*,image/*"
      multiple
      className="hidden"
      onChange={handleMediaFileChange}
    />

    <div
      ref={menuRef}
      className="flex items-center h-11 px-3 gap-1 border-b select-none relative"
      style={{
        background: 'hsl(var(--card))',
        borderColor: 'hsl(var(--border))',
        boxShadow: '0 1px 0 rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2)',
        zIndex: 50,
      }}
    >
      {/* Notification toast */}
      {notification && (
        <div
          className="absolute top-full right-1/2 translate-x-1/2 mt-2 px-4 py-2 rounded-lg text-xs font-medium z-50 pointer-events-none"
          style={{
            background: 'hsl(var(--primary))',
            color: 'white',
            boxShadow: '0 4px 20px hsl(var(--primary) / 0.4)',
          }}
        >
          {notification}
        </div>
      )}

      {/* Logo */}
      <div className="flex items-center gap-2 ml-3">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))' }}
        >
          <Film size={14} className="text-white" />
        </div>
        <span className="text-xs font-bold hidden sm:block" style={{ color: 'hsl(var(--primary))' }}>مونتاج AI</span>
      </div>

      {/* Menus */}
      <div className="flex items-center gap-0.5">
        {menus.map((menu) => (
          <div key={menu.id} className="relative">
            <button
              onClick={() => handleMenuClick(menu.id)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md transition-all duration-150"
              style={activeMenu === menu.id ? {
                background: 'hsl(var(--primary))',
                color: 'white',
                boxShadow: '0 0 10px hsl(var(--primary) / 0.5)',
              } : {
                color: 'hsl(var(--muted-foreground))',
              }}
            >
              {menu.icon}
              <span className="font-medium">{menu.label}</span>
              <ChevronDown size={10} className={`transition-transform ${activeMenu === menu.id ? 'rotate-180' : ''}`} />
            </button>

            {activeMenu === menu.id && (
              <div
                className="absolute top-full right-0 mt-1 min-w-[220px] py-1 rounded-xl z-50"
                style={{
                  background: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {menu.items.map((item, idx) => (
                  item.divider ? (
                    <div key={idx} className="my-1 border-t" style={{ borderColor: 'hsl(var(--border))' }} />
                  ) : (
                    <button
                      key={idx}
                      onClick={() => handleItemClick(item)}
                      disabled={item.disabled}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-1.5 text-xs text-right transition-all ${
                        item.disabled ? 'opacity-40 cursor-not-allowed' : 'hover:bg-white/5 hover:text-white cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {item.icon && <span className="text-[hsl(var(--muted-foreground))]">{item.icon}</span>}
                        <span>{item.label}</span>
                      </div>
                      {item.shortcut && (
                        <span className="text-[10px] text-[hsl(var(--muted-foreground))] font-mono shrink-0">{item.shortcut}</span>
                      )}
                    </button>
                  )
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex-1" />

      {/* Project Name */}
      <div className="flex items-center gap-2">
        {editingName ? (
          <input
            autoFocus
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            onBlur={() => { updateProjectName(projectName); setEditingName(false); }}
            onKeyDown={(e) => { if (e.key === 'Enter') { updateProjectName(projectName); setEditingName(false); } }}
            className="text-xs px-2 py-1 rounded-md border outline-none text-center w-32"
            style={{ background: 'hsl(var(--input))', borderColor: 'hsl(var(--ring))', color: 'hsl(var(--foreground))' }}
          />
        ) : (
          <button
            onClick={() => setEditingName(true)}
            className="text-xs px-2 py-1 rounded-md hover:bg-white/5 transition-colors"
            title="انقر للتعديل"
          >
            {project.name}
          </button>
        )}
      </div>

      {/* Theme Switcher */}
      <div className="flex items-center gap-1 ml-2">
        {THEMES.map((t) => (
          <button
            key={t.id}
            title={t.label}
            onClick={() => setTheme(t.id)}
            className="w-6 h-6 rounded-md flex items-center justify-center text-xs transition-all duration-200"
            style={theme === t.id ? {
              background: 'hsl(var(--primary))',
              boxShadow: '0 0 8px hsl(var(--primary) / 0.6)',
              transform: 'scale(1.1)',
            } : {
              background: 'hsl(var(--secondary))',
              opacity: 0.6,
            }}
          >
            {t.icon}
          </button>
        ))}
      </div>

      {/* Save + Export */}
      <div className="flex items-center gap-1 ml-1">
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-all hover:brightness-110"
          style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--secondary-foreground))' }}
          title="Ctrl+S — حفظ المشروع كملف JSON"
        >
          <Save size={12} />
          <span>حفظ</span>
        </button>
        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-all hover:scale-[1.03]"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))',
            color: 'hsl(var(--primary-foreground))',
            boxShadow: '0 0 12px hsl(var(--primary) / 0.4)',
          }}
        >
          <Download size={12} />
          <span>تصدير</span>
        </button>
      </div>
    </div>

    {/* Export Modal */}
    {showExportModal && (
      <ExportModal onClose={() => setShowExportModal(false)} />
    )}
  </>
  );
}
