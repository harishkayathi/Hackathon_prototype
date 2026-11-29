import { useState } from 'react';
import { CheckCircle2, Circle, ChevronDown, Lightbulb, Target, Wrench } from 'lucide-react';
import { strategies, Category } from '@/data/content';

const difficultyIcon = {
  'Quick win': Target,
  'Takes some setup': Lightbulb,
  'Bigger project': Wrench,
} as const;

const difficultyStyle = {
  'Quick win': 'bg-success-50 text-success-700 border-success-200',
  'Takes some setup': 'bg-warning-50 text-warning-600 border-warning-100',
  'Bigger project': 'bg-accent-50 text-accent-700 border-accent-200',
} as const;

export function ToolkitPage() {
  // which steps the user has checked off — { 's1-0': true, 's1-1': false, ... }
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [openId, setOpenId] = useState<string | null>(strategies[0]?.id ?? null);

  const toggle = (key: string) => setChecked((c) => ({ ...c, [key]: !c[key] }));

  const totalSteps = strategies.reduce((sum, s) => sum + s.steps.length, 0);
  const doneSteps = Object.values(checked).filter(Boolean).length;
  const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="animate-fade-up mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold hc-text text-slate-900 sm:text-4xl">
          Teacher Toolkit
        </h1>
        <p className="mt-2 max-w-2xl hc-text text-slate-600">
          Step-by-step strategies you can try in your classroom this week. Check off each step as
          you go — your progress hangs around in your browser.
        </p>
      </header>

      {/* Progress */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold hc-text text-slate-700">
            You have done {doneSteps} of {totalSteps} steps
          </p>
          <span className="text-sm font-bold text-primary-600">{pct}%</span>
        </div>
        <div
          className="h-2.5 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={doneSteps}
          aria-valuemin={0}
          aria-valuemax={totalSteps}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Strategy list */}
      <div className="space-y-4">
        {strategies.map((s) => {
          const isOpen = openId === s.id;
          const Icon = difficultyIcon[s.difficulty];
          const stepsDone = s.steps.filter((_, i) => checked[`${s.id}-${i}`]).length;

          return (
            <div
              key={s.id}
              className="hc-surface overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : s.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-slate-50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="block text-base font-semibold hc-text text-slate-900">
                    {s.title}
                  </span>
                  <span className="mt-0.5 block text-sm hc-text text-slate-600">{s.summary}</span>
                  <span className="mt-1.5 flex items-center gap-2">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold ${
                        difficultyStyle[s.difficulty]
                      }`}
                    >
                      {s.difficulty}
                    </span>
                    <span className="text-xs hc-text text-slate-500">
                      {stepsDone}/{s.steps.length} done
                    </span>
                  </span>
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 px-5 py-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide hc-text text-slate-500">
                    Topic: {s.category as Category}
                  </p>
                  <ul className="space-y-1">
                    {s.steps.map((step, i) => {
                      const key = `${s.id}-${i}`;
                      const isDone = !!checked[key];
                      return (
                        <li key={i}>
                          <button
                            type="button"
                            onClick={() => toggle(key)}
                            aria-pressed={isDone}
                            className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                              isDone ? 'bg-success-50' : 'hover:bg-slate-50'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success-500" />
                            ) : (
                              <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                            )}
                            <span
                              className={`hc-text ${
                                isDone ? 'text-slate-500 line-through' : 'text-slate-700'
                              }`}
                            >
                              {step}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
