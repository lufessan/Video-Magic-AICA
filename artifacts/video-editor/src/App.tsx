import { useEffect } from 'react';
import { useEditorStore } from './store/editorStore';
import TopMenuBar from './components/TopMenuBar';
import LeftSidebar from './components/LeftSidebar';
import ContentPanel from './components/ContentPanel';
import PreviewPanel from './components/PreviewPanel';
import PropertiesPanel from './components/PropertiesPanel';
import Timeline from './components/Timeline';
import { Theme } from './types/editor';

const THEME_CLASSES: Record<Theme, string> = {
  dark: '',
  light: 'theme-light',
  sunset: 'theme-sunset',
  neon: 'theme-neon',
};

function App() {
  const { theme } = useEditorStore();

  useEffect(() => {
    const root = document.documentElement;
    Object.values(THEME_CLASSES).forEach(cls => { if (cls) root.classList.remove(cls); });
    const themeClass = THEME_CLASSES[theme];
    if (themeClass) root.classList.add(themeClass);
  }, [theme]);

  return (
    <div
      className="flex flex-col h-screen w-screen overflow-hidden"
      style={{
        background: 'hsl(var(--background))',
        color: 'hsl(var(--foreground))',
        direction: 'rtl',
        fontFamily: 'Cairo, sans-serif',
      }}
    >
      {/* Top Menu Bar */}
      <TopMenuBar />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Panel Icons */}
        <LeftSidebar />

        {/* Content Panel - Panel Detail */}
        <ContentPanel />

        {/* Center - Preview + Timeline */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          {/* Preview Panel */}
          <PreviewPanel />

          {/* Timeline */}
          <Timeline />
        </div>

        {/* Right - Properties Panel */}
        <PropertiesPanel />
      </div>

      {/* Ambient neon background for neon theme */}
      {theme === 'neon' && (
        <>
          <div
            className="fixed inset-0 pointer-events-none z-0"
            style={{
              background: 'radial-gradient(ellipse at 20% 50%, rgba(0,245,255,0.03) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(255,0,255,0.03) 0%, transparent 60%)',
            }}
          />
        </>
      )}
    </div>
  );
}

export default App;
