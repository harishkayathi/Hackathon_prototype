import { useState } from 'react';
import {
  Accessibility,
  Type,
  Eye,
  Volume2,
  Square,
  Move,
  Zap,
  RotateCcw,
  X,
  Check,
} from 'lucide-react';
import { useA11y } from '@/context/A11yContext';

const FONT_SCALES = [
  { label: 'S', value: 0.85 },
  { label: 'M', value: 1 },
  { label: 'L', value: 1.15 },
  { label: 'XL', value: 1.3 },
];

export function A11yToolbar({ inline = false }: { inline?: boolean }) {
  const a = useA11y();
  const [open, setOpen] = useState(false);

  return (
    <div className={inline ? 'relative' : undefined}>
      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label="Open accessibility settings"
        className={
          inline
            ? 'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900'
            : 'hc-surface fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/30 transition hover:scale-105 hover:bg-primary-700 focus-visible:outline-2'
        }
      >
        {open ? <X className="h-5 w-5" /> : <Accessibility className="h-5 w-5" />}
        {inline && <span>Settings</span>}
      </button>

      {/* Panel */}
      {open && (
        <div
          id="a11y-panel"
          role="dialog"
          aria-label="Accessibility settings"
          className={`hc-surface animate-fade-up z-50 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl ${
            inline ? 'absolute right-0 top-full mt-3' : 'fixed bottom-24 right-5'
          }`}
        >
          <div className="mb-4 flex items-center gap-2">
            <Accessibility className="h-5 w-5 text-primary-600" />
            <h2 className="text-base font-semibold hc-text text-slate-800">
              Make it work for you
            </h2>
          </div>

          {/* Font size */}
          <fieldset className="mb-4">
            <legend className="mb-2 flex items-center gap-1.5 text-sm font-medium hc-text text-slate-700">
              <Type className="h-4 w-4" /> Text size
            </legend>
            <div className="grid grid-cols-4 gap-1.5">
              {FONT_SCALES.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => a.setFontScale(s.value)}
                  aria-pressed={a.fontScale === s.value}
                  className={`rounded-lg border px-2 py-1.5 text-sm font-medium transition ${
                    a.fontScale === s.value
                      ? 'border-primary-600 bg-primary-50 text-primary-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-primary-300'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Toggles */}
          <div className="space-y-2">
            <ToggleRow
              icon={<Eye className="h-4 w-4" />}
              label="High contrast"
              on={a.highContrast}
              onToggle={a.toggleHighContrast}
            />
            <ToggleRow
              icon={<Type className="h-4 w-4" />}
              label="Easy-read font"
              on={a.dyslexiaFont}
              onToggle={a.toggleDyslexiaFont}
            />
            <ToggleRow
              icon={<Zap className="h-4 w-4" />}
              label="Calm things down"
              on={a.reduceMotion}
              onToggle={a.toggleReduceMotion}
            />
            <ToggleRow
              icon={<Move className="h-4 w-4" />}
              label="Reading guide bar"
              on={a.readingGuide}
              onToggle={a.toggleReadingGuide}
            />
          </div>

          <div className="my-4 h-px bg-slate-200" />

          {/* TTS */}
          <div className="mb-3">
            <p className="mb-2 flex items-center gap-1.5 text-sm font-medium hc-text text-slate-700">
              <Volume2 className="h-4 w-4" /> Read this page to me
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => a.speak(document.body.innerText.slice(0, 4000))}
                className="flex-1 rounded-lg bg-primary-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-primary-700"
              >
                Play
              </button>
              <button
                type="button"
                onClick={a.stopSpeaking}
                aria-label="Stop reading"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <Square className="h-4 w-4" />
              </button>
            </div>
            {a.isSpeaking && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-primary-600">
                <span className="inline-block h-2 w-2 animate-soft-pulse rounded-full bg-primary-500" />
                Reading…
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={a.reset}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" /> Reset everything
          </button>
        </div>
      )}
    </div>
  );
}

function ToggleRow({
  icon,
  label,
  on,
  onToggle,
}: {
  icon: React.ReactNode;
  label: string;
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-sm font-medium transition ${
        on
          ? 'border-primary-300 bg-primary-50 text-primary-700'
          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
      }`}
    >
      <span className="flex items-center gap-2">
        {icon}
        {label}
      </span>
      <span
        className={`flex h-5 w-9 items-center rounded-full p-0.5 transition ${
          on ? 'bg-primary-500' : 'bg-slate-300'
        }`}
      >
        <span
          className={`flex h-4 w-4 items-center justify-center rounded-full bg-white shadow transition ${
            on ? 'translate-x-4' : 'translate-x-0'
          }`}
        >
          {on && <Check className="h-3 w-3 text-primary-600" />}
        </span>
      </span>
    </button>
  );
}
