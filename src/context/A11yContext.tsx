import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';

export interface A11ySettings {
  fontScale: number; // 0.85 | 1 | 1.15 | 1.3
  dyslexiaFont: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
  readingGuide: boolean;
}

export interface A11yContextValue extends A11ySettings {
  setFontScale: (v: number) => void;
  toggleDyslexiaFont: () => void;
  toggleHighContrast: () => void;
  toggleReduceMotion: () => void;
  toggleReadingGuide: () => void;
  speak: (text: string) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  reset: () => void;
}

const DEFAULTS: A11ySettings = {
  fontScale: 1,
  dyslexiaFont: false,
  highContrast: false,
  reduceMotion: false,
  readingGuide: false,
};

const A11yContext = createContext<A11yContextValue | null>(null);

const STORAGE_KEY = 'learnforall-a11y';

function loadSettings(): A11ySettings {
  if (typeof window === 'undefined') return DEFAULTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function A11yProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<A11ySettings>(loadSettings);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Persist + apply to <html> / <body>
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* ignore */
    }
    const root = document.documentElement;
    root.style.setProperty('--font-scale', String(settings.fontScale));
    root.classList.toggle('font-dyslexia', settings.dyslexiaFont);
    root.classList.toggle('high-contrast', settings.highContrast);
    root.classList.toggle('reduce-motion', settings.reduceMotion);
  }, [settings]);

  // Reading guide overlay (a focus bar that follows the mouse)
  useEffect(() => {
    if (!settings.readingGuide) {
      const existing = document.getElementById('reading-guide-bar');
      existing?.remove();
      return;
    }
    let bar = document.getElementById('reading-guide-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'reading-guide-bar';
      bar.style.cssText =
        'position:fixed;left:0;right:0;height:2.5rem;background:rgba(13,148,136,0.15);' +
        'border-top:2px solid rgba(13,148,136,0.5);border-bottom:2px solid rgba(13,148,136,0.5);' +
        'pointer-events:none;z-index:9998;top:50%;transform:translateY(-50%);';
      document.body.appendChild(bar);
    }
    const onMove = (e: MouseEvent) => {
      if (bar) bar.style.top = e.clientY - 20 + 'px';
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
    };
  }, [settings.readingGuide]);

  const setFontScale = useCallback((v: number) => {
    setSettings((s) => ({ ...s, fontScale: v }));
  }, []);
  const toggleDyslexiaFont = useCallback(() => {
    setSettings((s) => ({ ...s, dyslexiaFont: !s.dyslexiaFont }));
  }, []);
  const toggleHighContrast = useCallback(() => {
    setSettings((s) => ({ ...s, highContrast: !s.highContrast }));
  }, []);
  const toggleReduceMotion = useCallback(() => {
    setSettings((s) => ({ ...s, reduceMotion: !s.reduceMotion }));
  }, []);
  const toggleReadingGuide = useCallback(() => {
    setSettings((s) => ({ ...s, readingGuide: !s.readingGuide }));
  }, []);
  const reset = useCallback(() => setSettings(DEFAULTS), []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.95;
      utter.onend = () => setIsSpeaking(false);
      utter.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utter);
    },
    []
  );

  const value: A11yContextValue = {
    ...settings,
    setFontScale,
    toggleDyslexiaFont,
    toggleHighContrast,
    toggleReduceMotion,
    toggleReadingGuide,
    speak,
    stopSpeaking,
    isSpeaking,
    reset,
  };

  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>;
}

export function useA11y(): A11yContextValue {
  const ctx = useContext(A11yContext);
  if (!ctx) throw new Error('useA11y must be used within A11yProvider');
  return ctx;
}
