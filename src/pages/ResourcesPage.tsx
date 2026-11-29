import { useMemo, useState } from 'react';
import { Search, Filter, X, ArrowLeft, Clock, Tag, Volume2, Square } from 'lucide-react';
import {
  resources,
  categories,
  audienceOptions,
  resourceTypeOptions,
  Resource,
  Category,
  Audience,
  ResourceType,
} from '@/data/content';
import { ResourceCard } from '@/components/ResourceCard';
import { useNav } from '@/context/NavContext';
import { useA11y } from '@/context/A11yContext';

export function ResourcesPage() {
  const { resourceId, openResource, closeResource } = useNav();

  // filter state — all start at "All" so everything shows by default
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<Category | 'All'>('All');
  const [audience, setAudience] = useState<Audience | 'All'>('All');
  const [type, setType] = useState<ResourceType | 'All'>('All');

  const filtered = useMemo(() => {
    return resources.filter((r) => {
      if (cat !== 'All' && r.category !== cat) return false;
      if (audience !== 'All' && r.audience !== audience && r.audience !== 'Everyone') return false;
      if (type !== 'All' && r.type !== type) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = (r.title + ' ' + r.blurb + ' ' + r.tags.join(' ')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, cat, audience, type]);

  const selected = resourceId ? resources.find((r) => r.id === resourceId) ?? null : null;

  if (selected) {
    return <ResourceDetail resource={selected} onBack={closeResource} />;
  }

  const hasFilters = cat !== 'All' || audience !== 'All' || type !== 'All' || query !== '';
  const clearAll = () => {
    setCat('All');
    setAudience('All');
    setType('All');
    setQuery('');
  };

  return (
    <div className="animate-fade-up mx-auto max-w-8xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold hc-text text-slate-900 sm:text-4xl">Resource Library</h1>
        <p className="mt-2 max-w-2xl hc-text text-slate-600">
          Guides, tools, articles, and courses — all picked with inclusive learning in mind. Search
          or filter to narrow things down.
        </p>
      </header>

      {/* Filters */}
      <div className="mb-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, tag, or keyword…"
            aria-label="Search resources"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm hc-text text-slate-800 placeholder:text-slate-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <SelectField
            label="Topic"
            icon={<Filter className="h-4 w-4" />}
            value={cat}
            onChange={(v) => setCat(v as Category | 'All')}
            options={['All', ...categories.map((c) => c.name)]}
          />
          <SelectField
            label="Who is it for"
            icon={<Filter className="h-4 w-4" />}
            value={audience}
            onChange={(v) => setAudience(v as Audience | 'All')}
            options={['All', ...audienceOptions]}
          />
          <SelectField
            label="Format"
            icon={<Filter className="h-4 w-4" />}
            value={type}
            onChange={(v) => setType(v as ResourceType | 'All')}
            options={['All', ...resourceTypeOptions]}
          />
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            <X className="h-4 w-4" /> Clear filters
          </button>
        )}
      </div>

      <p className="mb-4 text-sm hc-text text-slate-600" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'resource' : 'resources'} found
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <p className="text-base font-semibold hc-text text-slate-700">Nothing matched that</p>
          <p className="mt-1 text-sm hc-text text-slate-500">
            Try tweaking your filters or search words.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((r) => (
            <ResourceCard key={r.id} resource={r} />
          ))}
        </div>
      )}
    </div>
  );
}

function SelectField({
  label,
  icon,
  value,
  onChange,
  options,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide hc-text text-slate-500">
        {icon} {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm hc-text text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function ResourceDetail({ resource, onBack }: { resource: Resource; onBack: () => void }) {
  const a = useA11y();
  const speakText = `${resource.title}. ${resource.blurb}. Tags: ${resource.tags.join(', ')}.`;

  return (
    <div className="animate-fade-up mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to library
      </button>

      <article className="hc-surface rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700">
            {resource.type}
          </span>
          <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium hc-text text-slate-600">
            {resource.category}
          </span>
          <span className="flex items-center gap-1 text-xs hc-text text-slate-500">
            <Clock className="h-3.5 w-3.5" /> {resource.readTime}
          </span>
        </div>

        <h1 className="text-2xl font-bold hc-text text-slate-900 sm:text-3xl">
          {resource.title}
        </h1>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => a.speak(speakText)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-primary-700"
          >
            <Volume2 className="h-4 w-4" /> Read to me
          </button>
          {a.isSpeaking && (
            <button
              type="button"
              onClick={a.stopSpeaking}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <Square className="h-4 w-4" /> Stop
            </button>
          )}
        </div>

        <p className="mt-6 text-base leading-relaxed hc-text text-slate-700">{resource.blurb}</p>

        <div className="mt-6 space-y-4 text-sm leading-relaxed hc-text text-slate-700">
          <p>
            This is a prototype entry. In the full version, this page will have the complete guide
            with interactive examples, downloadable templates, and embedded video — all held to the
            same accessibility standard as the rest of the site.
          </p>
          <h2 className="text-lg font-semibold hc-text text-slate-900">What you will get</h2>
          <ul className="space-y-2">
            {[
              'The core idea in plain language, no jargon',
              'Steps you can actually use in class today',
              'Tips for adapting it to different learners',
              'Free tools and templates to hit the ground running',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                {item}
              </li>
            ))}
          </ul>
          <h2 className="text-lg font-semibold hc-text text-slate-900">Who it is for</h2>
          <p>
            Best for <strong>{resource.audience}</strong>. The content is written so anyone can
            follow along, no matter how much they already know.
          </p>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide hc-text text-slate-500">
            <Tag className="h-3.5 w-3.5" /> Tags
          </p>
          <div className="flex flex-wrap gap-2">
            {resource.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium hc-text text-slate-600"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
