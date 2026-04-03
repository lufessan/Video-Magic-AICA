import { useState, useRef, useEffect } from 'react';
import { useEditorStore } from '../store/editorStore';
import { MenuType, Theme } from '../types/editor';
import {
  Film, Edit3, Eye, Sparkles, Music, Type, Download,
  Save, FolderOpen, Plus, Undo, Redo, Copy, Scissors,
  Clipboard, Settings, Sun, Moon, Sunset, Zap, 
  ChevronDown, Monitor, FileVideo, Share2, HelpCircle,
  Grid3X3, Magnet, Volume2, VolumeX, Info, Keyboard
} from 'lucide-react';

const THEMES: { id: Theme; label: string; icon: React.ReactNode; class: string }[] = [
  { id: 'dark', label: 'داكن فاخر', icon: <Moon size={14} />, class: '' },
  { id: 'light', label: 'فاتح نظيف', icon: <Sun size={14} />, class: 'theme-light' },
  { id: 'sunset', label: 'غروب الشمس', icon: <span>🌅</span>, class: 'theme-sunset' },
  { id: 'neon', label: 'نيون سيبراني', icon: <Zap size={14} />, class: 'theme-neon' },
];

interface MenuItemDef {
  label: string;
  shortcut?: string;
  icon?: React.ReactNode;
  divider?: boolean;
  action?: () => void;
  submenu?: MenuItemDef[];
  disabled?: boolean;
}

export default function TopMenuBar() {
  const { theme, setTheme, project, updateProjectName, showGrid, toggleGrid, snapToGrid, toggleSnap, isMuted, setMuted } = useEditorStore();
  const [activeMenu, setActiveMenu] = useState<MenuType>(null);
  const [editingName, setEditingName] = useState(false);
  const [projectName, setProjectName] = useState(project.name);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentTheme = THEMES.find(t => t.id === theme);

  const menus: { id: MenuType; label: string; icon: React.ReactNode; items: MenuItemDef[] }[] = [
    {
      id: 'file',
      label: 'ملف',
      icon: <Film size={14} />,
      items: [
        { label: 'مشروع جديد', shortcut: 'Ctrl+N', icon: <Plus size={12} />, action: () => {} },
        { label: 'فتح مشروع', shortcut: 'Ctrl+O', icon: <FolderOpen size={12} />, action: () => {} },
        { divider: true, label: '' },
        { label: 'حفظ', shortcut: 'Ctrl+S', icon: <Save size={12} />, action: () => {} },
        { label: 'حفظ باسم', shortcut: 'Ctrl+Shift+S', action: () => {} },
        { divider: true, label: '' },
        { label: 'استيراد وسائط', shortcut: 'Ctrl+I', action: () => {} },
        { divider: true, label: '' },
        { label: 'خصائص المشروع', icon: <Settings size={12} />, action: () => {} },
      ]
    },
    {
      id: 'edit',
      label: 'تحرير',
      icon: <Edit3 size={14} />,
      items: [
        { label: 'تراجع', shortcut: 'Ctrl+Z', icon: <Undo size={12} />, action: () => {} },
        { label: 'إعادة', shortcut: 'Ctrl+Y', icon: <Redo size={12} />, action: () => {} },
        { divider: true, label: '' },
        { label: 'نسخ', shortcut: 'Ctrl+C', icon: <Copy size={12} />, action: () => {} },
        { label: 'قص', shortcut: 'Ctrl+X', icon: <Scissors size={12} />, action: () => {} },
        { label: 'لصق', shortcut: 'Ctrl+V', icon: <Clipboard size={12} />, action: () => {} },
        { divider: true, label: '' },
        { label: 'تحديد الكل', shortcut: 'Ctrl+A', action: () => {} },
        { label: 'حذف المحدد', shortcut: 'Delete', action: () => {} },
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
        { label: 'تكبير', shortcut: 'Ctrl+=', action: () => useEditorStore.getState().setZoom(useEditorStore.getState().zoom * 1.2) },
        { label: 'تصغير', shortcut: 'Ctrl+-', action: () => useEditorStore.getState().setZoom(useEditorStore.getState().zoom / 1.2) },
        { label: 'ملاءمة للشاشة', shortcut: 'Ctrl+0', action: () => useEditorStore.getState().setZoom(1) },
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
        { divider: true, label: '' },
        { label: 'إزالة الخلفية', icon: <Sparkles size={12} />, action: () => useEditorStore.getState().setActivePanel('ai') },
        { label: 'تحسين الفيديو بالذكاء الاصطناعي', action: () => useEditorStore.getState().setActivePanel('ai') },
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
        { label: 'إضافة صوت', action: () => useEditorStore.getState().setActivePanel('media') },
        { divider: true, label: '' },
        { label: 'إزالة الضجيج', action: () => useEditorStore.getState().setActivePanel('ai') },
        { label: 'توليد موسيقى بالذكاء الاصطناعي', action: () => useEditorStore.getState().setActivePanel('ai') },
        { label: 'تحويل نص لصوت', action: () => useEditorStore.getState().setActivePanel('ai') },
      ]
    },
    {
      id: 'text',
      label: 'نص',
      icon: <Type size={14} />,
      items: [
        { label: 'إضافة نص', action: () => useEditorStore.getState().setActivePanel('text') },
        { label: 'قوالب النص', action: () => useEditorStore.getState().setActivePanel('text') },
        { divider: true, label: '' },
        { label: 'توليد ترجمة تلقائية', icon: <Sparkles size={12} />, action: () => useEditorStore.getState().setActivePanel('ai') },
        { label: 'إنشاء عناوين بالذكاء الاصطناعي', action: () => useEditorStore.getState().setActivePanel('ai') },
      ]
    },
    {
      id: 'export',
      label: 'تصدير',
      icon: <Download size={14} />,
      items: [
        { label: 'تصدير فيديو (MP4)', icon: <FileVideo size={12} />, action: () => {} },
        { label: 'تصدير بجودة 4K', action: () => {} },
        { label: 'تصدير بجودة 1080p', action: () => {} },
        { label: 'تصدير بجودة 720p', action: () => {} },
        { divider: true, label: '' },
        { label: 'تصدير GIF', action: () => {} },
        { label: 'تصدير MP3 (صوت فقط)', action: () => {} },
        { divider: true, label: '' },
        { label: 'مشاركة', icon: <Share2 size={12} />, action: () => {} },
      ]
    },
  ];

  const handleMenuClick = (menuId: MenuType) => {
    setActiveMenu(activeMenu === menuId ? null : menuId);
  };

  const handleItemClick = (item: MenuItemDef) => {
    if (item.disabled) return;
    item.action?.();
    setActiveMenu(null);
  };

  return (
    <div
      ref={menuRef}
      className="flex items-center h-11 px-3 gap-1 border-b select-none"
      style={{
        background: 'hsl(var(--card))',
        borderColor: 'hsl(var(--border))',
        boxShadow: '0 1px 0 rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 ml-3 ml-4">
        <div className="relative">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center neon-glow-rotate" 
            style={{ background: 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))' }}>
            <Film size={14} className="text-white" />
          </div>
        </div>
        <span className="text-xs font-bold gradient-text hidden sm:block">مونتاج AI</span>
      </div>

      {/* Menus */}
      <div className="flex items-center gap-0.5">
        {menus.map((menu) => (
          <div key={menu.id} className="relative">
            <button
              onClick={() => handleMenuClick(menu.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md transition-all duration-150 ${
                activeMenu === menu.id
                  ? 'text-white'
                  : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'
              }`}
              style={activeMenu === menu.id ? {
                background: 'hsl(var(--primary))',
                boxShadow: '0 0 10px hsl(var(--primary) / 0.5)',
              } : {}}
            >
              {menu.icon}
              <span className="font-medium">{menu.label}</span>
              <ChevronDown size={10} className={`transition-transform ${activeMenu === menu.id ? 'rotate-180' : ''}`} />
            </button>

            {activeMenu === menu.id && (
              <div
                className="absolute top-full right-0 mt-1 min-w-[200px] py-1 rounded-xl z-50 fade-scale-in"
                style={{
                  background: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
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
                      className={`w-full flex items-center justify-between gap-3 px-3 py-1.5 text-xs text-right transition-all duration-100 ${
                        item.disabled
                          ? 'opacity-40 cursor-not-allowed'
                          : 'hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {item.icon && <span className="text-[hsl(var(--muted-foreground))]">{item.icon}</span>}
                        <span>{item.label}</span>
                      </div>
                      {item.shortcut && (
                        <span className="text-[10px] text-[hsl(var(--muted-foreground))] font-mono">{item.shortcut}</span>
                      )}
                    </button>
                  )
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Spacer */}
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
            className="text-xs px-2 py-1 rounded-md border outline-none text-center min-w-0 w-32"
            style={{
              background: 'hsl(var(--input))',
              borderColor: 'hsl(var(--ring))',
              color: 'hsl(var(--foreground))',
            }}
          />
        ) : (
          <button
            onClick={() => setEditingName(true)}
            className="text-xs px-2 py-1 rounded-md hover:bg-white/5 transition-colors"
            style={{ color: 'hsl(var(--foreground))' }}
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
            className={`w-6 h-6 rounded-md flex items-center justify-center text-xs transition-all duration-200 ${
              theme === t.id ? 'scale-110' : 'opacity-50 hover:opacity-80'
            }`}
            style={theme === t.id ? {
              background: 'hsl(var(--primary))',
              boxShadow: '0 0 8px hsl(var(--primary) / 0.6)',
            } : { background: 'hsl(var(--secondary))' }}
          >
            {t.icon}
          </button>
        ))}
      </div>

      {/* Save + Export */}
      <div className="flex items-center gap-1 ml-1">
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-all hover:brightness-110 btn-neon"
          style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--secondary-foreground))' }}
        >
          <Save size={12} />
          <span>حفظ</span>
        </button>
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-all btn-neon"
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
  );
}
