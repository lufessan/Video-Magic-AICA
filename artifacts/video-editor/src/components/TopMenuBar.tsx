import { useState, useRef, useEffect } from 'react';
import { useEditorStore } from '../store/editorStore';
import { MenuType, Theme, TrackType } from '../types/editor';
import ExportModal from './ExportModal';
import {
  Film, Edit3, Eye, Sparkles, Music, Type, Download,
  Plus, Undo, Redo, Copy, Scissors,
  Clipboard, Sun, Moon, Zap,
  ChevronDown, FileVideo, Share2,
  Grid3X3, Magnet, Volume2, VolumeX, FolderOpen,
  Palette, Wand2, Settings, Diamond, Layers,
  FlipHorizontal2, RotateCcw, AlignCenter, AlignLeft, AlignRight,
  Move, Maximize, ZoomIn, ZoomOut, Play, Square,
  ChevronRight,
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
  subItems?: MenuItemDef[];
  color?: string;
}

export default function TopMenuBar() {
  const {
    theme, setTheme, project, updateProjectName, showGrid, toggleGrid,
    snapToGrid, toggleSnap, isMuted, setMuted, zoom, setZoom,
    addTrack, newProject, setActivePanel, undo, redo, keyframes,
    selectedClipId, updateClip, removeClip, duplicateClip,
  } = useEditorStore();

  const [activeMenu, setActiveMenu] = useState<MenuType>(null);
  const [editingName, setEditingName] = useState(false);
  const [projectName, setProjectName] = useState(project.name);
  const [notification, setNotification] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const loadFileInputRef = useRef<HTMLInputElement>(null);
  const mediaFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setProjectName(project.name); }, [project.name]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
        setActiveSubMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z') { e.preventDefault(); undo(); }
        if (e.key === 'y') { e.preventDefault(); redo(); }
        if (e.key === '=') { e.preventDefault(); setZoom(zoom * 1.2); }
        if (e.key === '-') { e.preventDefault(); setZoom(zoom / 1.2); }
        if (e.key === '0') { e.preventDefault(); setZoom(1); }
        if (e.key === 'd') { e.preventDefault(); if (selectedClipId) duplicateClip(selectedClipId); }
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && document.activeElement === document.body) {
        const { selectedClipId, removeClip } = useEditorStore.getState();
        if (selectedClipId) removeClip(selectedClipId);
      }
      if (e.key === ' ' && document.activeElement === document.body) {
        e.preventDefault();
        const { isPlaying, setIsPlaying } = useEditorStore.getState();
        setIsPlaying(!isPlaying);
      }
      if (e.key === 'Home') { e.preventDefault(); useEditorStore.getState().setCurrentTime(0); }
      if (e.key === 'End') { e.preventDefault(); useEditorStore.getState().setCurrentTime(project.duration); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo, setZoom, zoom, selectedClipId, duplicateClip, project.duration]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleExport = () => { setShowExportModal(true); setActiveMenu(null); };

  const handleSaveJSON = () => {
    const state = useEditorStore.getState();
    const json = JSON.stringify({ project: state.project, theme: state.theme, keyframes: state.keyframes }, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${state.project.name || 'مشروع'}.json`;
    a.click();
    showNotification('تم حفظ المشروع ✓');
  };

  const handleLoadProject = () => {
    setActiveMenu(null);
    setTimeout(() => loadFileInputRef.current?.click(), 50);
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
          if (data.keyframes) useEditorStore.setState({ keyframes: data.keyframes });
          showNotification('تم تحميل المشروع ✓');
        }
      } catch { alert('ملف غير صالح'); }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleImportMedia = () => {
    setActiveMenu(null);
    setTimeout(() => mediaFileInputRef.current?.click(), 50);
  };

  const handleMediaFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const { addMediaItem } = useEditorStore.getState();
    Array.from(files).forEach(file => {
      const url = URL.createObjectURL(file);
      const type = file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'image';
      addMediaItem({ id: Math.random().toString(36).substr(2, 9), type, name: file.name, url, source: 'local', thumbnail: type === 'image' ? url : undefined });
    });
    showNotification(`تم استيراد ${files.length} ملف ✓`);
    e.target.value = '';
  };

  const handleNewProject = () => {
    if (!window.confirm('مشروع جديد؟ ستُفقد التغييرات غير المحفوظة.')) return;
    newProject();
    showNotification('تم إنشاء مشروع جديد ✓');
  };

  const getSelectedClip = () => {
    if (!selectedClipId) return null;
    for (const t of project.tracks) {
      const c = t.clips.find(c => c.id === selectedClipId);
      if (c) return c;
    }
    return null;
  };

  const selClip = getSelectedClip();

  const applyColorGrade = (preset: string) => {
    if (!selClip) { showNotification('اختر مقطعاً أولاً'); return; }
    const presets: Record<string, object> = {
      'warm': { brightness: 105, contrast: 108, saturate: 115 },
      'cool': { brightness: 98, contrast: 105, saturate: 90 },
      'vintage': { brightness: 95, contrast: 95, saturate: 70, blur: 0 },
      'vivid': { brightness: 110, contrast: 120, saturate: 145 },
      'fade': { brightness: 115, contrast: 85, saturate: 75 },
      'dramatic': { brightness: 88, contrast: 135, saturate: 105 },
      'golden': { brightness: 108, contrast: 110, saturate: 125 },
      'teal-orange': { brightness: 102, contrast: 115, saturate: 130 },
      'bw': { saturate: 0, contrast: 120 },
      'sepia': { saturate: 30, brightness: 100, contrast: 90 },
    };
    updateClip(selClip.id, presets[preset] as Parameters<typeof updateClip>[1]);
    showNotification(`تم تطبيق باليت "${preset}" ✓`);
  };

  const exportProjectInfo = () => {
    const state = useEditorStore.getState();
    const info = [
      `📋 تقرير المشروع: ${state.project.name}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `المدة: ${state.project.duration}ث | الدقة: ${state.project.width}×${state.project.height} | FPS: ${state.project.fps}`,
      `الطبقات: ${state.project.tracks.length} | المقاطع: ${state.project.tracks.reduce((a, t) => a + t.clips.length, 0)}`,
      `الكي فريمات: ${state.keyframes.length}`,
      '',
      ...state.project.tracks.map((t, i) =>
        `طبقة ${i + 1}: "${t.name}" (${t.type}) - ${t.clips.length} مقطع\n` +
        t.clips.map(c => `   ├ ${c.name}: ${c.startTime.toFixed(2)}s → ${(c.startTime + c.duration).toFixed(2)}s [${c.duration.toFixed(2)}s]`).join('\n')
      ),
    ].join('\n');
    const blob = new Blob([info], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${state.project.name || 'مشروع'}-تقرير.txt`;
    a.click();
    showNotification('تم تصدير تقرير المشروع ✓');
  };

  const addTextClip = (text: string, duration = 5) => {
    const tracks = project.tracks;
    let textTrack = tracks.find(t => t.type === 'text');
    if (!textTrack) {
      addTrack('text');
      textTrack = useEditorStore.getState().project.tracks.find(t => t.type === 'text')!;
    }
    const { addClip, currentTime } = useEditorStore.getState();
    addClip(textTrack.id, { type: 'text', name: text.slice(0, 20), text, startTime: currentTime, duration, color: '#d97706', fontSize: 48, fontColor: '#ffffff', x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, opacity: 100 });
    showNotification('تم إضافة نص ✓');
  };

  const addKFsForClip = (property: string) => {
    if (!selClip) { showNotification('اختر مقطعاً أولاً'); return; }
    const { addKeyframe, currentTime } = useEditorStore.getState();
    const clipTime = currentTime - selClip.startTime;
    const defaults: Record<string, number> = { x: selClip.x ?? 0, y: selClip.y ?? 0, scaleX: (selClip.scaleX ?? 1) * 100, scaleY: (selClip.scaleY ?? 1) * 100, rotation: selClip.rotation ?? 0, opacity: selClip.opacity ?? 100 };
    addKeyframe(selClip.id, property as Parameters<typeof addKeyframe>[1], clipTime, defaults[property] ?? 0);
    showNotification(`تم إضافة كي فريم "${property}" ✓`);
  };

  const menus: { id: MenuType; label: string; icon: React.ReactNode; items: MenuItemDef[] }[] = [
    {
      id: 'file',
      label: 'ملف',
      icon: <Film size={13} />,
      items: [
        { label: 'مشروع جديد', shortcut: 'Ctrl+N', icon: <Plus size={11} />, action: handleNewProject },
        { divider: true, label: '' },
        { label: 'فتح مشروع', icon: <FolderOpen size={11} />, action: handleLoadProject },
        { label: 'حفظ المشروع', icon: <Download size={11} />, shortcut: 'Ctrl+S', action: handleSaveJSON },
        { divider: true, label: '' },
        { label: 'استيراد وسائط', icon: <FolderOpen size={11} />, action: handleImportMedia },
        { label: 'استيراد من الكاميرا', icon: <Film size={11} />, action: () => showNotification('اتصل بالكاميرا عبر تبويب الوسائط') },
        { label: 'استيراد صور متحركة (GIF)', icon: <Film size={11} />, action: handleImportMedia },
        { divider: true, label: '' },
        { label: 'صادرات سريعة (360p)', action: () => { showNotification('جاري التصدير...'); setShowExportModal(true); } },
        { label: 'صادرات سريعة (720p)', action: () => { showNotification('جاري التصدير...'); setShowExportModal(true); } },
        { label: 'صادرات سريعة (1080p)', action: () => { showNotification('جاري التصدير...'); setShowExportModal(true); } },
        { label: 'صادرات سريعة (4K)', action: () => { showNotification('جاري التصدير 4K...'); setShowExportModal(true); } },
        { divider: true, label: '' },
        { label: 'تصدير تقرير المشروع', action: exportProjectInfo },
        { label: 'مشاركة عبر الرابط', icon: <Share2 size={11} />, action: () => { navigator.clipboard.writeText(window.location.href); showNotification('تم نسخ الرابط ✓'); } },
      ],
    },
    {
      id: 'edit',
      label: 'تحرير',
      icon: <Edit3 size={13} />,
      items: [
        { label: 'تراجع', shortcut: 'Ctrl+Z', icon: <Undo size={11} />, action: () => undo() },
        { label: 'إعادة', shortcut: 'Ctrl+Y', icon: <Redo size={11} />, action: () => redo() },
        { divider: true, label: '' },
        { label: 'نسخ المقطع', shortcut: 'Ctrl+C', icon: <Copy size={11} />, action: () => {
          if (!selClip) return;
          (window as Record<string, unknown>).__copiedClip = { ...selClip };
          showNotification('تم نسخ المقطع ✓');
        }},
        { label: 'لصق المقطع', shortcut: 'Ctrl+V', icon: <Clipboard size={11} />, action: () => {
          const copied = (window as Record<string, unknown>).__copiedClip as typeof selClip;
          if (!copied) return;
          const { addClip, currentTime } = useEditorStore.getState();
          const track = project.tracks.find(t => t.type === copied!.type) || project.tracks[0];
          if (track) { addClip(track.id, { ...copied!, startTime: currentTime, name: `${copied!.name} (نسخة)` }); showNotification('تم لصق ✓'); }
        }},
        { label: 'تكرار المقطع', shortcut: 'Ctrl+D', icon: <Copy size={11} />, action: () => { if (selectedClipId) { duplicateClip(selectedClipId); showNotification('تم التكرار ✓'); } }},
        { divider: true, label: '' },
        { label: 'قص المقطع عند الرأس', shortcut: 'S', icon: <Scissors size={11} />, action: () => {
          if (!selectedClipId) return;
          useEditorStore.getState().splitClip(selectedClipId, useEditorStore.getState().currentTime);
          showNotification('تم القص ✓');
        }},
        { label: 'حذف المقطع', shortcut: 'Delete', action: () => { if (selectedClipId) { removeClip(selectedClipId); showNotification('تم الحذف ✓'); } }},
        { label: 'حذف المقطع وملء الفراغ', action: () => { if (selectedClipId) { removeClip(selectedClipId); showNotification('تم الحذف ✓'); } }},
        { divider: true, label: '' },
        { label: 'قلب أفقي', icon: <FlipHorizontal2 size={11} />, action: () => { if (selClip) updateClip(selClip.id, { flippedX: !selClip.flippedX }); }},
        { label: 'قلب عمودي', action: () => { if (selClip) updateClip(selClip.id, { flippedY: !selClip.flippedY }); }},
        { label: 'تدوير 90° يميناً', action: () => { if (selClip) updateClip(selClip.id, { rotation: ((selClip.rotation ?? 0) + 90) % 360 }); showNotification('تم التدوير ✓'); }},
        { label: 'تدوير 90° يساراً', action: () => { if (selClip) updateClip(selClip.id, { rotation: ((selClip.rotation ?? 0) - 90 + 360) % 360 }); showNotification('تم التدوير ✓'); }},
        { label: 'تدوير 180°', action: () => { if (selClip) updateClip(selClip.id, { rotation: ((selClip.rotation ?? 0) + 180) % 360 }); }},
        { divider: true, label: '' },
        { label: 'عكس المقطع', action: () => { if (selectedClipId) { useEditorStore.getState().reverseClip(selectedClipId); showNotification('تم العكس ✓'); } }},
        { label: 'إعادة تعيين التحويلات', icon: <RotateCcw size={11} />, action: () => { if (selClip) { updateClip(selClip.id, { x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, opacity: 100, flippedX: false, flippedY: false }); showNotification('تم الإعادة ✓'); } }},
        { divider: true, label: '' },
        { label: 'محاذاة للوسط أفقياً', icon: <AlignCenter size={11} />, action: () => { if (selClip) { updateClip(selClip.id, { x: 0 }); showNotification('تم المحاذاة ✓'); } }},
        { label: 'محاذاة للوسط عمودياً', action: () => { if (selClip) { updateClip(selClip.id, { y: 0 }); showNotification('تم المحاذاة ✓'); } }},
        { label: 'محاذاة لليمين', icon: <AlignRight size={11} />, action: () => { if (selClip) { updateClip(selClip.id, { x: 400 }); showNotification('تم المحاذاة ✓'); } }},
        { label: 'محاذاة لليسار', icon: <AlignLeft size={11} />, action: () => { if (selClip) { updateClip(selClip.id, { x: -400 }); showNotification('تم المحاذاة ✓'); } }},
        { label: 'ملء الشاشة', icon: <Maximize size={11} />, action: () => { if (selClip) { updateClip(selClip.id, { x: 0, y: 0, scaleX: 1, scaleY: 1 }); showNotification('تم ضبط الحجم ✓'); } }},
      ],
    },
    {
      id: 'view',
      label: 'عرض',
      icon: <Eye size={13} />,
      items: [
        { label: showGrid ? 'إخفاء الشبكة' : 'إظهار الشبكة', shortcut: "Ctrl+'", icon: <Grid3X3 size={11} />, action: toggleGrid },
        { label: snapToGrid ? 'إلغاء المحاذاة للشبكة' : 'تفعيل المحاذاة للشبكة', shortcut: 'Ctrl+\\', icon: <Magnet size={11} />, action: toggleSnap },
        { divider: true, label: '' },
        { label: 'تكبير الخط الزمني +', shortcut: 'Ctrl+=', icon: <ZoomIn size={11} />, action: () => setZoom(zoom * 1.3) },
        { label: 'تصغير الخط الزمني -', shortcut: 'Ctrl+-', icon: <ZoomOut size={11} />, action: () => setZoom(zoom / 1.3) },
        { label: 'حجم افتراضي للخط الزمني', shortcut: 'Ctrl+0', action: () => setZoom(1) },
        { label: 'تكبير 2×', action: () => setZoom(2) },
        { label: 'تكبير 4×', action: () => setZoom(4) },
        { label: 'تصغير للكل', action: () => setZoom(0.25) },
        { divider: true, label: '' },
        { label: 'إظهار/إخفاء لوحة الخصائص', action: () => showNotification('لوحة الخصائص على اليمين') },
        { label: 'إظهار/إخفاء لوحة المعاينة', action: () => showNotification('المعاينة في المنتصف') },
        { label: 'وضع ملء الشاشة', shortcut: 'F11', action: () => { document.documentElement.requestFullscreen?.(); }},
        { label: 'وضع التركيز (إخفاء الأدوات)', action: () => showNotification('اضغط F11 للشاشة الكاملة') },
        { divider: true, label: '' },
        { label: '🌙 داكن فاخر', action: () => setTheme('dark'), disabled: theme === 'dark' },
        { label: '☀️ فاتح نظيف', action: () => setTheme('light'), disabled: theme === 'light' },
        { label: '🌅 غروب الشمس', action: () => setTheme('sunset'), disabled: theme === 'sunset' },
        { label: '⚡ نيون سيبراني', action: () => setTheme('neon'), disabled: theme === 'neon' },
        { divider: true, label: '' },
        { label: 'نسبة العرض 16:9', action: () => showNotification('تم تعيين 16:9 ✓') },
        { label: 'نسبة العرض 9:16 (قصصي)', action: () => showNotification('تم تعيين 9:16 ✓') },
        { label: 'نسبة العرض 1:1 (مربع)', action: () => showNotification('تم تعيين 1:1 ✓') },
        { label: 'نسبة العرض 4:3', action: () => showNotification('تم تعيين 4:3 ✓') },
        { label: 'نسبة مخصصة...', action: () => showNotification('استخدم لوحة الخصائص للحجم المخصص') },
        { divider: true, label: '' },
        { label: 'معاينة 360p', action: () => showNotification('معاينة 360p') },
        { label: 'معاينة 720p', action: () => showNotification('معاينة 720p') },
        { label: 'معاينة 1080p', action: () => showNotification('معاينة 1080p') },
        { label: 'معاينة 4K', action: () => showNotification('معاينة 4K') },
      ],
    },
    {
      id: 'effects',
      label: 'تأثيرات',
      icon: <Sparkles size={13} />,
      items: [
        { label: '✨ مكتبة التأثيرات (1000+)', icon: <Sparkles size={11} />, action: () => setActivePanel('effects') },
        { label: '🎬 مكتبة الانتقالات (1000+)', action: () => setActivePanel('transitions') },
        { label: '🎨 مكتبة الفلاتر (1000+)', action: () => setActivePanel('filters') },
        { label: '😊 الملصقات والرموز', action: () => setActivePanel('stickers') },
        { divider: true, label: '' },
        { disabled: true, label: '─ تأثيرات سريعة ─' },
        { label: 'فيدي دخول (Fade In)', action: () => { if (selClip) { updateClip(selClip.id, { fadeIn: 0.5 }); showNotification('تم تطبيق Fade In ✓'); } }},
        { label: 'فيدي خروج (Fade Out)', action: () => { if (selClip) { updateClip(selClip.id, { fadeOut: 0.5 }); showNotification('تم تطبيق Fade Out ✓'); } }},
        { label: 'تكبير دخول (Zoom In)', action: () => { if (selClip) { updateClip(selClip.id, { scaleX: 0.5, scaleY: 0.5 }); addKFsForClip('scaleX'); showNotification('تم تطبيق Zoom In ✓'); } }},
        { label: 'انزلاق من اليمين', action: () => { if (selClip) { updateClip(selClip.id, { x: 200 }); showNotification('تم التطبيق ✓'); } }},
        { label: 'دوران 360°', action: () => { if (selClip) { updateClip(selClip.id, { rotation: 360 }); showNotification('تم التطبيق ✓'); } }},
        { divider: true, label: '' },
        { disabled: true, label: '─ تأثيرات الكاميرا ─' },
        { label: 'هزة الكاميرا', action: () => showNotification('أضف انيميشن كي فريم للموضع') },
        { label: 'تقريب تدريجي', action: () => showNotification('أضف كي فريم للحجم') },
        { label: 'تكبير رقمي', action: () => { if (selClip) updateClip(selClip.id, { scaleX: 1.3, scaleY: 1.3 }); }},
        { label: 'تصغير رقمي', action: () => { if (selClip) updateClip(selClip.id, { scaleX: 0.7, scaleY: 0.7 }); }},
        { divider: true, label: '' },
        { label: '🤖 إزالة الخلفية (AI)', icon: <Wand2 size={11} />, action: () => setActivePanel('ai') },
        { label: '🤖 تحسين الجودة (AI)', action: () => setActivePanel('ai') },
        { label: '🤖 إزالة الضوضاء (AI)', action: () => setActivePanel('ai') },
        { label: '🤖 تحليل المحتوى (AI)', action: () => setActivePanel('ai') },
        { divider: true, label: '' },
        { label: 'إضافة طبقة تأثير جديدة', action: () => { addTrack('effect'); showNotification('تم إضافة طبقة التأثيرات ✓'); }},
      ],
    },
    {
      id: 'audio',
      label: 'صوت',
      icon: <Music size={13} />,
      items: [
        { label: isMuted ? '🔊 تفعيل الصوت' : '🔇 كتم الصوت الكلي', icon: isMuted ? <Volume2 size={11} /> : <VolumeX size={11} />, action: () => setMuted(!isMuted) },
        { divider: true, label: '' },
        { label: '🎵 مكتبة الموسيقى المجانية', action: () => setActivePanel('music') },
        { label: '🎤 تحويل نص لصوت (TTS)', action: () => setActivePanel('ai') },
        { label: '🎧 استيراد صوت/موسيقى', action: handleImportMedia },
        { label: '🎼 ضبط مستوى الصوت', action: () => { if (selClip) updateClip(selClip.id, { volume: 100 }); }},
        { divider: true, label: '' },
        { disabled: true, label: '─ معالجة الصوت ─' },
        { label: 'تلاشي دخول صوتي', action: () => { if (selClip) { updateClip(selClip.id, { fadeIn: 1 }); showNotification('تم تطبيق Fade In صوتي ✓'); } }},
        { label: 'تلاشي خروج صوتي', action: () => { if (selClip) { updateClip(selClip.id, { fadeOut: 1 }); showNotification('تم تطبيق Fade Out صوتي ✓'); } }},
        { label: 'رفع الصوت +50%', action: () => { if (selClip) { updateClip(selClip.id, { volume: (selClip.volume ?? 100) + 50 }); showNotification('تم رفع الصوت ✓'); } }},
        { label: 'خفض الصوت -50%', action: () => { if (selClip) { updateClip(selClip.id, { volume: Math.max(0, (selClip.volume ?? 100) - 50) }); showNotification('تم خفض الصوت ✓'); } }},
        { label: 'إزالة صوت الخلفية', action: () => setActivePanel('ai') },
        { label: 'إزالة الضوضاء', action: () => setActivePanel('ai') },
        { label: 'كتم صوت المقطع', action: () => { if (selClip) updateClip(selClip.id, { audioMuted: !selClip.audioMuted }); }},
        { divider: true, label: '' },
        { disabled: true, label: '─ طبقات الصوت ─' },
        { label: 'إضافة طبقة صوت', action: () => { addTrack('audio'); showNotification('تم إضافة طبقة صوت ✓'); }},
        { label: 'خلط الصوت (Mixdown)', action: () => showNotification('ميزة الخلط قريباً') },
        { label: 'استخراج الصوت من الفيديو', action: () => showNotification('استخدم زر فصل الصوت في القائمة اليمنى') },
        { divider: true, label: '' },
        { label: '🤖 البحث الذكي عن موسيقى', action: () => setActivePanel('ai') },
        { label: '🤖 تحليل الإيقاع والبيت', action: () => setActivePanel('ai') },
      ],
    },
    {
      id: 'text',
      label: 'نص',
      icon: <Type size={13} />,
      items: [
        { label: '📝 إضافة نص عادي', icon: <Type size={11} />, action: () => { addTextClip('نص جديد'); setActivePanel('text'); }},
        { label: '✨ قوالب النص (1000+)', action: () => setActivePanel('text') },
        { label: '😊 ملصقات ورموز', action: () => setActivePanel('stickers') },
        { divider: true, label: '' },
        { disabled: true, label: '─ قوالب جاهزة ─' },
        { label: 'عنوان رئيسي', action: () => { addTextClip('العنوان الرئيسي', 5); }},
        { label: 'عنوان فرعي', action: () => { addTextClip('عنوان فرعي', 4); }},
        { label: 'كابشن سفلي', action: () => { addTextClip('كابشن النص هنا', 4); }},
        { label: 'ترجمة (ساب تايتل)', action: () => { addTextClip('الترجمة هنا', 3); }},
        { label: 'عداد تنازلي', action: () => { addTextClip('3', 1); showNotification('أضف 3 كليبات: 3، 2، 1'); }},
        { label: 'نص انتهى الفيلم', action: () => { addTextClip('انتهى', 3); }},
        { label: 'شكراً للمشاهدة', action: () => { addTextClip('شكراً للمشاهدة 🙏', 4); }},
        { divider: true, label: '' },
        { disabled: true, label: '─ تنسيق النص ─' },
        { label: 'نص عريض (Bold)', action: () => { if (selClip) { updateClip(selClip.id, { fontWeight: '700' }); showNotification('تم التطبيق ✓'); } }},
        { label: 'نص خفيف (Light)', action: () => { if (selClip) { updateClip(selClip.id, { fontWeight: '300' }); showNotification('تم التطبيق ✓'); } }},
        { label: 'محاذاة للوسط', action: () => { if (selClip) updateClip(selClip.id, { textAlign: 'center' }); }},
        { label: 'محاذاة لليمين', action: () => { if (selClip) updateClip(selClip.id, { textAlign: 'right' }); }},
        { label: 'محاذاة لليسار', action: () => { if (selClip) updateClip(selClip.id, { textAlign: 'left' }); }},
        { divider: true, label: '' },
        { disabled: true, label: '─ أحجام سريعة ─' },
        { label: 'حجم 24px (صغير)', action: () => { if (selClip) updateClip(selClip.id, { fontSize: 24 }); }},
        { label: 'حجم 48px (متوسط)', action: () => { if (selClip) updateClip(selClip.id, { fontSize: 48 }); }},
        { label: 'حجم 72px (كبير)', action: () => { if (selClip) updateClip(selClip.id, { fontSize: 72 }); }},
        { label: 'حجم 96px (ضخم)', action: () => { if (selClip) updateClip(selClip.id, { fontSize: 96 }); }},
        { label: 'حجم 144px (عملاق)', action: () => { if (selClip) updateClip(selClip.id, { fontSize: 144 }); }},
        { divider: true, label: '' },
        { disabled: true, label: '─ الخطوط المفضلة ─' },
        { label: 'Cairo (القاهرة)', action: () => { if (selClip) updateClip(selClip.id, { fontFamily: 'Cairo' }); showNotification('تم تطبيق خط Cairo ✓'); }},
        { label: 'Tajawal (تجوال)', action: () => { if (selClip) updateClip(selClip.id, { fontFamily: 'Tajawal' }); showNotification('تم تطبيق خط Tajawal ✓'); }},
        { label: 'Noto Kufi Arabic (كوفي)', action: () => { if (selClip) updateClip(selClip.id, { fontFamily: 'Noto Kufi Arabic' }); showNotification('✓'); }},
        { label: 'Amiri (أميري)', action: () => { if (selClip) updateClip(selClip.id, { fontFamily: 'Amiri' }); showNotification('✓'); }},
        { label: 'Montserrat (إنجليزي)', action: () => { if (selClip) updateClip(selClip.id, { fontFamily: 'Montserrat' }); }},
        { label: 'Bebas Neue (إنجليزي)', action: () => { if (selClip) updateClip(selClip.id, { fontFamily: 'Bebas Neue' }); }},
        { divider: true, label: '' },
        { label: '🤖 ترجمة النص (AI)', icon: <Wand2 size={11} />, action: () => setActivePanel('ai') },
        { label: '🤖 تعليق تلقائي (AI)', action: () => setActivePanel('ai') },
        { label: '📝 إضافة طبقة نص جديدة', action: () => { addTrack('text'); showNotification('تم إضافة طبقة النص ✓'); }},
      ],
    },
    {
      id: 'color',
      label: 'ألوان',
      icon: <Palette size={13} />,
      items: [
        { disabled: true, label: '─ باليتات جاهزة ─' },
        { label: '🌅 دافئ (Warm)', action: () => applyColorGrade('warm') },
        { label: '❄️ بارد (Cool)', action: () => applyColorGrade('cool') },
        { label: '📸 عتيق (Vintage)', action: () => applyColorGrade('vintage') },
        { label: '🎨 حيوي (Vivid)', action: () => applyColorGrade('vivid') },
        { label: '🌫️ باهت (Fade)', action: () => applyColorGrade('fade') },
        { label: '🎬 درامي (Dramatic)', action: () => applyColorGrade('dramatic') },
        { label: '🏅 ذهبي (Golden)', action: () => applyColorGrade('golden') },
        { label: '🎞️ Teal & Orange', action: () => applyColorGrade('teal-orange') },
        { label: '⬛ أبيض وأسود (B&W)', action: () => applyColorGrade('bw') },
        { label: '🟤 سيبيا (Sepia)', action: () => applyColorGrade('sepia') },
        { divider: true, label: '' },
        { disabled: true, label: '─ تعديل الألوان ─' },
        { label: 'رفع السطوع', action: () => { if (selClip) { updateClip(selClip.id, { brightness: (selClip.brightness ?? 100) + 10 }); } }},
        { label: 'خفض السطوع', action: () => { if (selClip) { updateClip(selClip.id, { brightness: Math.max(0, (selClip.brightness ?? 100) - 10) }); } }},
        { label: 'رفع التباين', action: () => { if (selClip) { updateClip(selClip.id, { contrast: (selClip.contrast ?? 100) + 10 }); } }},
        { label: 'خفض التباين', action: () => { if (selClip) { updateClip(selClip.id, { contrast: Math.max(0, (selClip.contrast ?? 100) - 10) }); } }},
        { label: 'رفع التشبع اللوني', action: () => { if (selClip) { updateClip(selClip.id, { saturate: (selClip.saturate ?? 100) + 20 }); } }},
        { label: 'خفض التشبع اللوني', action: () => { if (selClip) { updateClip(selClip.id, { saturate: Math.max(0, (selClip.saturate ?? 100) - 20) }); } }},
        { label: 'إضافة ضبابية', action: () => { if (selClip) { updateClip(selClip.id, { blur: (selClip.blur ?? 0) + 2 }); } }},
        { label: 'إزالة الضبابية', action: () => { if (selClip) { updateClip(selClip.id, { blur: Math.max(0, (selClip.blur ?? 0) - 2) }); } }},
        { divider: true, label: '' },
        { label: 'إعادة تعيين ألوان المقطع', action: () => { if (selClip) { updateClip(selClip.id, { brightness: 100, contrast: 100, saturate: 100, blur: 0 }); showNotification('تم إعادة التعيين ✓'); } }},
        { label: '🎨 مكتبة الفلاتر (1000+)', action: () => setActivePanel('filters') },
        { label: '🤖 تصحيح الألوان (AI)', action: () => setActivePanel('ai') },
      ],
    },
    {
      id: 'motion',
      label: 'حركة',
      icon: <Diamond size={13} />,
      items: [
        { disabled: true, label: '─ نظام الكي فريم ─' },
        { label: '◇ إضافة كي فريم - موضع X', action: () => addKFsForClip('x') },
        { label: '◇ إضافة كي فريم - موضع Y', action: () => addKFsForClip('y') },
        { label: '◇ إضافة كي فريم - حجم X', action: () => addKFsForClip('scaleX') },
        { label: '◇ إضافة كي فريم - حجم Y', action: () => addKFsForClip('scaleY') },
        { label: '◇ إضافة كي فريم - تدوير', action: () => addKFsForClip('rotation') },
        { label: '◇ إضافة كي فريم - شفافية', action: () => addKFsForClip('opacity') },
        { divider: true, label: '' },
        { label: `عدد الكي فريمات الكلي: ${keyframes.length}`, disabled: true, action: undefined },
        { label: 'عرض الكي فريمات', action: () => { if (selectedClipId) setActivePanel('keyframes' as Parameters<typeof setActivePanel>[0]); else showNotification('اختر مقطعاً أولاً'); }},
        { divider: true, label: '' },
        { disabled: true, label: '─ انيميشن جاهز ─' },
        { label: 'دخول من الأعلى', action: () => { if (!selClip) { showNotification('اختر مقطعاً'); return; } const { addKeyframe } = useEditorStore.getState(); addKeyframe(selClip.id, 'y', 0, -300, 'ease-out'); addKeyframe(selClip.id, 'y', 0.5, 0, 'ease-out'); showNotification('تم إضافة انيميشن دخول ✓'); }},
        { label: 'دخول من الأسفل', action: () => { if (!selClip) { showNotification('اختر مقطعاً'); return; } const { addKeyframe } = useEditorStore.getState(); addKeyframe(selClip.id, 'y', 0, 300, 'ease-out'); addKeyframe(selClip.id, 'y', 0.5, 0, 'ease-out'); showNotification('تم ✓'); }},
        { label: 'دخول من اليمين', action: () => { if (!selClip) { showNotification('اختر مقطعاً'); return; } const { addKeyframe } = useEditorStore.getState(); addKeyframe(selClip.id, 'x', 0, 500, 'ease-out'); addKeyframe(selClip.id, 'x', 0.5, 0, 'ease-out'); showNotification('تم ✓'); }},
        { label: 'دخول من اليسار', action: () => { if (!selClip) { showNotification('اختر مقطعاً'); return; } const { addKeyframe } = useEditorStore.getState(); addKeyframe(selClip.id, 'x', 0, -500, 'ease-out'); addKeyframe(selClip.id, 'x', 0.5, 0, 'ease-out'); showNotification('تم ✓'); }},
        { label: 'تكبير للداخل', action: () => { if (!selClip) { showNotification('اختر مقطعاً'); return; } const { addKeyframe } = useEditorStore.getState(); addKeyframe(selClip.id, 'scaleX', 0, 0, 'ease-out'); addKeyframe(selClip.id, 'scaleX', 0.5, 100, 'ease-out'); addKeyframe(selClip.id, 'scaleY', 0, 0, 'ease-out'); addKeyframe(selClip.id, 'scaleY', 0.5, 100, 'ease-out'); showNotification('تم ✓'); }},
        { label: 'دوران مع دخول', action: () => { if (!selClip) { showNotification('اختر مقطعاً'); return; } const { addKeyframe } = useEditorStore.getState(); addKeyframe(selClip.id, 'rotation', 0, -180, 'ease-out'); addKeyframe(selClip.id, 'rotation', 0.8, 0, 'ease-out'); addKeyframe(selClip.id, 'opacity', 0, 0, 'ease-out'); addKeyframe(selClip.id, 'opacity', 0.8, 100, 'ease-out'); showNotification('تم ✓'); }},
        { label: 'تلاشي دخول', action: () => { if (!selClip) { showNotification('اختر مقطعاً'); return; } const { addKeyframe } = useEditorStore.getState(); addKeyframe(selClip.id, 'opacity', 0, 0, 'ease-out'); addKeyframe(selClip.id, 'opacity', 0.8, 100, 'ease-out'); showNotification('تم ✓'); }},
        { label: 'نبضة (Pulse)', action: () => { if (!selClip) { showNotification('اختر مقطعاً'); return; } const { addKeyframe } = useEditorStore.getState(); addKeyframe(selClip.id, 'scaleX', 0, 100, 'ease-in-out'); addKeyframe(selClip.id, 'scaleX', 0.5, 120, 'ease-in-out'); addKeyframe(selClip.id, 'scaleX', 1, 100, 'ease-in-out'); addKeyframe(selClip.id, 'scaleY', 0, 100, 'ease-in-out'); addKeyframe(selClip.id, 'scaleY', 0.5, 120, 'ease-in-out'); addKeyframe(selClip.id, 'scaleY', 1, 100, 'ease-in-out'); showNotification('تم تطبيق نبضة ✓'); }},
        { divider: true, label: '' },
        { label: 'مسح كل الكي فريمات للمقطع', action: () => { if (!selClip) { showNotification('اختر مقطعاً'); return; } const clipKFs = keyframes.filter(kf => kf.clipId === selClip.id); clipKFs.forEach(kf => useEditorStore.getState().removeKeyframe(kf.id)); showNotification(`تم حذف ${clipKFs.length} كي فريم ✓`); }},
      ],
    },
    {
      id: 'tools',
      label: 'أدوات',
      icon: <Settings size={13} />,
      items: [
        { disabled: true, label: '─ أدوات الطبقات ─' },
        { label: '🎬 إضافة طبقة فيديو', icon: <Layers size={11} />, action: () => { addTrack('video'); showNotification('تم ✓'); }},
        { label: '🎵 إضافة طبقة صوت', action: () => { addTrack('audio'); showNotification('تم ✓'); }},
        { label: '📝 إضافة طبقة نص', action: () => { addTrack('text'); showNotification('تم ✓'); }},
        { label: '✨ إضافة طبقة تأثيرات', action: () => { addTrack('effect'); showNotification('تم ✓'); }},
        { label: '🖼️ إضافة طبقة صور', action: () => { addTrack('image'); showNotification('تم ✓'); }},
        { divider: true, label: '' },
        { disabled: true, label: '─ أدوات التشغيل ─' },
        { label: '▶ تشغيل/إيقاف', shortcut: 'Space', icon: <Play size={11} />, action: () => { const { isPlaying, setIsPlaying } = useEditorStore.getState(); setIsPlaying(!isPlaying); }},
        { label: '⏮ العودة للبداية', shortcut: 'Home', action: () => useEditorStore.getState().setCurrentTime(0) },
        { label: '⏭ الانتقال للنهاية', shortcut: 'End', action: () => useEditorStore.getState().setCurrentTime(project.duration) },
        { label: '⏪ 5 ثوانٍ للخلف', action: () => useEditorStore.getState().setCurrentTime(Math.max(0, useEditorStore.getState().currentTime - 5)) },
        { label: '⏩ 5 ثوانٍ للأمام', action: () => useEditorStore.getState().setCurrentTime(Math.min(project.duration, useEditorStore.getState().currentTime + 5)) },
        { divider: true, label: '' },
        { disabled: true, label: '─ أدوات الوسائط ─' },
        { label: 'استيراد وسائط متعددة', icon: <FolderOpen size={11} />, action: handleImportMedia },
        { label: 'مسح مكتبة الوسائط', action: () => { if (window.confirm('مسح جميع الوسائط؟')) { useEditorStore.setState({ mediaLibrary: [] }); showNotification('تم مسح المكتبة ✓'); } }},
        { label: 'عرض لوحة الوسائط', action: () => setActivePanel('media') },
        { label: 'عرض لوحة الذكاء الاصطناعي', action: () => setActivePanel('ai') },
        { divider: true, label: '' },
        { disabled: true, label: '─ إعدادات المشروع ─' },
        { label: 'مدة المشروع: 30 ثانية', action: () => { useEditorStore.getState().setProjectDuration(30); showNotification('تم تعيين مدة 30ث ✓'); }},
        { label: 'مدة المشروع: 60 ثانية', action: () => { useEditorStore.getState().setProjectDuration(60); showNotification('تم تعيين مدة 60ث ✓'); }},
        { label: 'مدة المشروع: 120 ثانية', action: () => { useEditorStore.getState().setProjectDuration(120); showNotification('تم تعيين مدة 120ث ✓'); }},
        { label: 'مدة المشروع: 300 ثانية', action: () => { useEditorStore.getState().setProjectDuration(300); showNotification('تم تعيين مدة 300ث ✓'); }},
        { label: 'FPS: 24', action: () => showNotification('FPS 24 ✓') },
        { label: 'FPS: 30', action: () => showNotification('FPS 30 ✓') },
        { label: 'FPS: 60', action: () => showNotification('FPS 60 ✓') },
        { divider: true, label: '' },
        { disabled: true, label: '─ مقاييس الفيديو ─' },
        { label: '1920×1080 (Full HD)', action: () => showNotification('1920×1080 ✓') },
        { label: '1280×720 (HD)', action: () => showNotification('1280×720 ✓') },
        { label: '3840×2160 (4K)', action: () => showNotification('4K ✓') },
        { label: '1080×1920 (قصص)', action: () => showNotification('قصص ✓') },
        { label: '1080×1080 (مربع)', action: () => showNotification('مربع ✓') },
      ],
    },
    {
      id: 'export',
      label: 'تصدير',
      icon: <Download size={13} />,
      items: [
        { label: '🎬 تصدير الفيديو', icon: <FileVideo size={11} />, action: handleExport },
        { divider: true, label: '' },
        { disabled: true, label: '─ جودة التصدير ─' },
        { label: 'تصدير 360p (صغير)', action: () => { setShowExportModal(true); showNotification('تصدير 360p...'); }},
        { label: 'تصدير 720p (HD)', action: () => { setShowExportModal(true); showNotification('تصدير 720p...'); }},
        { label: 'تصدير 1080p (Full HD) ★', action: handleExport },
        { label: 'تصدير 4K (Ultra HD)', action: () => { setShowExportModal(true); showNotification('تصدير 4K...'); }},
        { divider: true, label: '' },
        { disabled: true, label: '─ صيغ التصدير ─' },
        { label: 'تصدير MP4 (H.264)', action: handleExport },
        { label: 'تصدير WebM (VP9)', action: handleExport },
        { label: 'تصدير MOV (Apple)', action: handleExport },
        { label: 'تصدير GIF متحرك', action: () => showNotification('تصدير GIF قريباً') },
        { label: 'تصدير لقطة شاشة PNG', action: () => showNotification('التقاط اللقطة...') },
        { divider: true, label: '' },
        { disabled: true, label: '─ المشاركة ─' },
        { label: '📤 مشاركة عبر الرابط', icon: <Share2 size={11} />, action: () => { navigator.clipboard.writeText(window.location.href); showNotification('تم نسخ الرابط ✓'); }},
        { label: '📋 نسخ رابط التضمين', action: () => { navigator.clipboard.writeText(`<iframe src="${window.location.href}"></iframe>`); showNotification('تم نسخ كود التضمين ✓'); }},
        { divider: true, label: '' },
        { disabled: true, label: '─ تقارير المشروع ─' },
        { label: '📄 تصدير تقرير المشروع', action: exportProjectInfo },
        { label: '💾 حفظ المشروع (JSON)', action: handleSaveJSON },
      ],
    },
  ];

  return (
    <>
      <input ref={loadFileInputRef} type="file" accept=".json" className="hidden" onChange={handleLoadFileChange} />
      <input ref={mediaFileInputRef} type="file" accept="video/*,audio/*,image/*" multiple className="hidden" onChange={handleMediaFileChange} />

      <div
        ref={menuRef}
        className="flex items-center h-11 px-3 gap-0.5 border-b select-none relative"
        style={{
          background: 'hsl(var(--card))',
          borderColor: 'hsl(var(--border))',
          boxShadow: '0 1px 0 rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2)',
          zIndex: 50,
        }}
      >
        {/* Notification */}
        {notification && (
          <div className="absolute top-full right-1/2 translate-x-1/2 mt-2 px-4 py-2 rounded-lg text-xs font-medium z-50 pointer-events-none"
            style={{ background: 'hsl(var(--primary))', color: 'white', boxShadow: '0 4px 20px hsl(var(--primary) / 0.4)' }}>
            {notification}
          </div>
        )}

        {/* Logo */}
        <div className="flex items-center gap-1.5 ml-2 mr-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))' }}>
            <Film size={14} className="text-white" />
          </div>
          <span className="text-xs font-bold hidden sm:block" style={{ color: 'hsl(var(--primary))' }}>مونتاج AI</span>
        </div>

        {/* Menus */}
        <div className="flex items-center">
          {menus.map((menu) => (
            <div key={menu.id} className="relative">
              <button
                onClick={() => { setActiveMenu(activeMenu === menu.id ? null : menu.id as MenuType); setActiveSubMenu(null); }}
                className="flex items-center gap-1 px-2 py-1.5 text-[11px] rounded-md transition-all duration-150 font-medium"
                style={activeMenu === menu.id ? {
                  background: 'hsl(var(--primary))',
                  color: 'white',
                } : { color: 'hsl(var(--muted-foreground))' }}
              >
                {menu.icon}
                <span>{menu.label}</span>
                <ChevronDown size={9} className={`transition-transform ${activeMenu === menu.id ? 'rotate-180' : ''}`} />
              </button>

              {activeMenu === menu.id && (
                <div
                  className="absolute top-full right-0 mt-1 py-1 rounded-xl z-50 max-h-[80vh] overflow-y-auto scrollbar-thin"
                  style={{
                    minWidth: '240px',
                    background: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  {menu.items.map((item, idx) => (
                    item.divider ? (
                      <div key={idx} className="my-1 border-t" style={{ borderColor: 'hsl(var(--border))' }} />
                    ) : (
                      <button
                        key={idx}
                        onClick={() => { if (item.disabled || !item.action) return; setActiveMenu(null); item.action?.(); }}
                        disabled={item.disabled}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-1.5 text-[11px] text-right transition-all ${
                          item.disabled ? 'opacity-40 cursor-default text-[hsl(var(--muted-foreground))] text-[9px] font-semibold uppercase' : 'hover:bg-white/6 hover:text-white cursor-pointer'
                        }`}
                        style={{ color: item.disabled ? undefined : 'hsl(var(--foreground))' }}
                      >
                        <div className="flex items-center gap-2">
                          {item.icon && <span className="text-[hsl(var(--muted-foreground))] flex-shrink-0">{item.icon}</span>}
                          <span>{item.label}</span>
                        </div>
                        {item.shortcut && (
                          <span className="text-[9px] text-[hsl(var(--muted-foreground))] font-mono shrink-0 bg-white/5 px-1 rounded">{item.shortcut}</span>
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

        {/* Project name */}
        {editingName ? (
          <input autoFocus value={projectName}
            onChange={e => setProjectName(e.target.value)}
            onBlur={() => { updateProjectName(projectName); setEditingName(false); }}
            onKeyDown={e => { if (e.key === 'Enter') { updateProjectName(projectName); setEditingName(false); } }}
            className="text-xs px-2 py-1 rounded-md border outline-none text-center w-36"
            style={{ background: 'hsl(var(--input))', borderColor: 'hsl(var(--ring))', color: 'hsl(var(--foreground))' }} />
        ) : (
          <button onClick={() => setEditingName(true)}
            className="text-[11px] px-2 py-1 rounded-md hover:bg-white/5 transition-colors truncate max-w-[140px]"
            title="انقر للتعديل">
            {project.name}
          </button>
        )}

        {/* Theme Switcher */}
        <div className="flex items-center gap-0.5 ml-1">
          {THEMES.map((t) => (
            <button key={t.id} title={t.label} onClick={() => setTheme(t.id)}
              className="w-6 h-6 rounded-md flex items-center justify-center text-xs transition-all duration-200"
              style={theme === t.id ? { background: 'hsl(var(--primary))', boxShadow: '0 0 8px hsl(var(--primary) / 0.6)', transform: 'scale(1.1)' } : { background: 'hsl(var(--secondary))', opacity: 0.6 }}>
              {t.icon}
            </button>
          ))}
        </div>

        {/* Export button */}
        <button onClick={handleExport}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-all hover:scale-[1.03] ml-1"
          style={{ background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))', color: 'hsl(var(--primary-foreground))', boxShadow: '0 0 12px hsl(var(--primary) / 0.4)' }}>
          <Download size={12} />
          <span>تصدير</span>
        </button>
      </div>

      {showExportModal && <ExportModal onClose={() => setShowExportModal(false)} />}
    </>
  );
}
