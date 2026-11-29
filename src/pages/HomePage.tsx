import {
  ArrowRight,
  BookOpen,
  Users,
  Lightbulb,
  Volume2,
  Eye,
  Type,
  Sparkles,
} from 'lucide-react';
import { useNav } from '@/context/NavContext';
import { resources, stories, strategies } from '@/data/content';
import { ResourceCard } from '@/components/ResourceCard';

// The homepage content is kept close to the page so it is easy to tune.
const stats = [
  { value: '12+', label: 'Resources' },
  { value: '6', label: 'Strategies' },
  { value: '9', label: 'Topics' },
  { value: '4', label: 'Access tools' },
];

const categoryCards = [
  { icon: BookOpen, label: 'Dyslexia & Reading', count: 2 },
  { icon: Users, label: 'Autism & Sensory', count: 2 },
  { icon: Eye, label: 'Vision', count: 2 },
  { icon: Volume2, label: 'Hearing', count: 1 },
  { icon: Type, label: 'ADHD & Focus', count: 1 },
  { icon: Lightbulb, label: 'General / UDL', count: 1 },
];

export function HomePage() {
  const { navigate } = useNav();
  const featured = resources.slice(0, 3);
  const topStory = stories[0];

  return (
    <div className="animate-fade-up">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #0f766e 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-8xl px-4 py-16 sm:px-6 lg:py-24 lg:px-8">
          <div className="block">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                <Sparkles className="h-3.5 w-3.5" />
                Built different from the start
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight hc-text text-slate-900 sm:text-5xl lg:text-6xl">
                Learning that{' '}
                <span className="text-primary-600">works for everyone</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg hc-text text-slate-600">
                LearnForAll is a place where accessibility is not bolted on at the end. It is the
                starting point. Browse resources, grab classroom strategies, and use built-in tools
                that make learning work for every kind of learner.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('resources')}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition hover:bg-primary-700 hover:shadow-xl"
                >
                  Browse resources <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('toolkit')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-base font-semibold hc-text text-slate-700 transition hover:border-primary-300 hover:text-primary-600"
                >
                  <Lightbulb className="h-5 w-5" /> Teacher toolkit
                </button>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-3xl font-bold text-primary-600">{s.value}</dd>
                    <p className="mt-0.5 text-xs font-medium hc-text text-slate-500">{s.label}</p>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ── Topic cards ── */}
      <section className="mx-auto max-w-8xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold hc-text text-slate-900 sm:text-3xl">
              Pick a topic
            </h2>
            <p className="mt-2 hc-text text-slate-600">
              From screen readers to sensory breaks — find what fits.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('resources')}
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 sm:inline-flex"
          >
            See everything <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryCards.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => navigate('resources')}
              className="hc-surface group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition group-hover:bg-primary-100">
                <c.icon className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold hc-text text-slate-900">
                  {c.label}
                </span>
                <span className="block text-xs hc-text text-slate-500">
                  {c.count} resource{c.count !== 1 ? 's' : ''}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:text-primary-600" />
            </button>
          ))}
        </div>
      </section>

      {/* ── Featured resources ── */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold hc-text text-slate-900 sm:text-3xl">
              Good stuff to start with
            </h2>
            <p className="mt-2 hc-text text-slate-600">
              Hand-picked guides and tools we think you will like.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Story spotlight ── */}
      <section className="mx-auto max-w-8xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-white sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                <Users className="h-3.5 w-3.5" /> From the community
              </span>
              <blockquote className="mt-5 text-xl font-medium leading-relaxed sm:text-2xl">
                &ldquo;{topStory.quote}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm font-semibold text-primary-100">
                {topStory.name} — {topStory.role}, {topStory.location}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
              <p className="text-sm font-medium uppercase tracking-wide text-primary-100">
                The takeaway
              </p>
              <p className="mt-2 text-lg font-semibold">{topStory.takeaway}</p>
              <button
                type="button"
                onClick={() => navigate('stories')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-primary-700 transition hover:bg-primary-50"
              >
                More stories <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Strategies teaser ── */}
      <section className="mx-auto max-w-8xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold hc-text text-slate-900 sm:text-3xl">
              Things you can try Monday morning
            </h2>
            <p className="mt-2 hc-text text-slate-600">
              {strategies.length} classroom strategies, broken into checkable steps.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('toolkit')}
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 sm:inline-flex"
          >
            See all <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {strategies.slice(0, 3).map((s) => (
            <div
              key={s.id}
              className="hc-surface rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span className="mb-2 inline-flex rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-semibold text-accent-700">
                {s.difficulty}
              </span>
              <h3 className="text-base font-semibold hc-text text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm hc-text text-slate-600">{s.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto max-w-8xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <h2 className="text-2xl font-bold hc-text text-slate-900 sm:text-3xl">
            Give the access tools a spin
          </h2>
          <p className="mx-auto mt-3 max-w-lg hc-text text-slate-600">
            Tap the little icon in the bottom-right corner. You can bump up the text size, switch
            fonts, turn on high contrast, or have this page read out loud.
          </p>
          <button
            type="button"
            onClick={() => navigate('resources')}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition hover:bg-primary-700"
          >
            Start exploring <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
