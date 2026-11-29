import { Clock, ArrowRight } from 'lucide-react';
import { Resource } from '@/data/content';
import { useNav } from '@/context/NavContext';

// Color tags for each resource type — keeps the cards visually distinct.
const typeStyles: Record<string, string> = {
  Guide: 'bg-primary-50 text-primary-700 border-primary-200',
  Article: 'bg-accent-50 text-accent-700 border-accent-200',
  Video: 'bg-secondary-50 text-secondary-700 border-secondary-200',
  Tool: 'bg-success-50 text-success-700 border-success-200',
  Checklist: 'bg-warning-50 text-warning-600 border-warning-100',
  Course: 'bg-error-50 text-error-700 border-error-100',
};

const audienceStyles: Record<string, string> = {
  Everyone: 'bg-slate-100 text-slate-600',
  Learners: 'bg-primary-100 text-primary-700',
  Educators: 'bg-accent-100 text-accent-700',
  Parents: 'bg-secondary-100 text-secondary-700',
};

export function ResourceCard({ resource }: { resource: Resource }) {
  const { openResource } = useNav();

  return (
    <article className="hc-surface group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
            typeStyles[resource.type] ?? typeStyles.Guide
          }`}
        >
          {resource.type}
        </span>
        <span className="flex items-center gap-1 text-xs hc-text text-slate-500">
          <Clock className="h-3.5 w-3.5" />
          {resource.readTime}
        </span>
      </div>

      <h3 className="mb-2 text-base font-semibold hc-text text-slate-900 group-hover:text-primary-700">
        {resource.title}
      </h3>
      <p className="mb-3 line-clamp-3 flex-1 text-sm hc-text text-slate-600">
        {resource.blurb}
      </p>

      <div className="mb-4 flex flex-wrap gap-1.5">
        <span
          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
            audienceStyles[resource.audience] ?? audienceStyles.Everyone
          }`}
        >
          {resource.audience}
        </span>
        <span className="inline-flex rounded-full bg-slate-50 px-2 py-0.5 text-xs font-medium hc-text text-slate-500">
          {resource.category}
        </span>
      </div>

      <button
        type="button"
        onClick={() => openResource(resource.id)}
        className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition group-hover:gap-2.5 hover:text-primary-700"
      >
        Read more <ArrowRight className="h-4 w-4" />
      </button>
    </article>
  );
}
