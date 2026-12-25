import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { TopBar, type ThemeMode } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { SmartSearchSection } from './components/SmartSearchSection';
import { FeatureBento } from './components/FeatureBento';
import { PinnedShowcase } from './components/PinnedShowcase';
import { HorizontalGallery } from './components/HorizontalGallery';
import { SegmentsAndPackages } from './components/SegmentsAndPackages';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { StoreModal } from './components/StoreModal';
import { ToastContainer, type ToastItem } from './components/ToastContainer';

function applyTheme(mode: ThemeMode) {
  const prefersLight =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: light)').matches;
  const resolved = mode === 'auto' ? (prefersLight ? 'light' : 'dark') : mode;
  document.documentElement.setAttribute('data-theme', resolved);
  document.documentElement.setAttribute('data-theme-mode', mode);
  if (resolved === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  const meta = document.getElementById('themeColorMeta');
  if (meta) {
    meta.setAttribute('content', resolved === 'dark' ? '#07090d' : '#d7ebff');
  }
}

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('erbea_theme_mode');
      if (saved === 'light' || saved === 'dark' || saved === 'auto') return saved;
    } catch {
      // ignore storage errors
    }
    return 'auto';
  });

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    applyTheme(themeMode);
    try {
      localStorage.setItem('erbea_theme_mode', themeMode);
    } catch {
      // ignore storage errors
    }

    if (themeMode !== 'auto') return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const handler = () => applyTheme('auto');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [themeMode]);

  const handleNotify = useCallback(
    (title: string, desc: string, type: 'success' | 'error' = 'success') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev, { id, title, desc, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const handleDismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full">
        <AmbientBackdrop />

        <TopBar
          themeMode={themeMode}
          onChangeTheme={setThemeMode}
          onOpenDemo={() => setDemoModalOpen(true)}
        />

        {/* 1. PARALLAX HERO SECTION */}
        <HeroSection
          themeMode={themeMode}
          onChangeTheme={setThemeMode}
          onOpenDemo={() => setDemoModalOpen(true)}
        />

        <SmartSearchSection />

        <FeatureBento />

        {/* 2. PIN SECTION (STICKY FEATURE SHOWCASE) */}
        <PinnedShowcase onOpenDemo={() => setDemoModalOpen(true)} />

        {/* 3. HORIZONTAL SCROLL GALLERY */}
        <HorizontalGallery />

        <SegmentsAndPackages onOpenDemo={() => setDemoModalOpen(true)} />

        <TestimonialsSection onNotify={handleNotify} />

        <FaqAndFooter onOpenDemo={() => setDemoModalOpen(true)} />

        <StoreModal
          open={demoModalOpen}
          onClose={() => setDemoModalOpen(false)}
          onNotify={handleNotify}
        />

        <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />
      </div>
    </MotionConfig>
  );
}
