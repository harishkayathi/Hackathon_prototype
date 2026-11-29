import { Quote, MapPin, User } from 'lucide-react';
import { stories } from '@/data/content';

export function StoriesPage() {
  const [top, ...rest] = stories;

  return (
    <div className="animate-fade-up mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold hc-text text-slate-900 sm:text-4xl">
          Real People, Real Stories
        </h1>
        <p className="mx-auto mt-3 max-w-2xl hc-text text-slate-600">
          Voices from learners, teachers, and families who live inclusive education every day. Each
          one shows how a small shift can open doors for everyone.
        </p>
      </header>

      {/* Big featured quote */}
      <figure className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-white sm:p-12">
        <Quote className="h-10 w-10 text-primary-200" />
        <blockquote className="mt-4 text-xl font-medium leading-relaxed sm:text-2xl">
          &ldquo;{top.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-lg font-bold backdrop-blur">
            {top.name.charAt(0)}
          </span>
          <span>
            <span className="block font-semibold">{top.name}</span>
            <span className="text-sm text-primary-100">
              {top.role} · {top.location}
            </span>
          </span>
        </figcaption>
      </figure>

      {/* Rest of the stories */}
      <div className="grid gap-5 sm:grid-cols-2">
        {rest.map((s) => (
          <article
            key={s.id}
            className="hc-surface flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-base font-bold text-primary-600">
                {s.name.charAt(0)}
              </span>
              <div>
                <p className="text-sm font-semibold hc-text text-slate-900">{s.name}</p>
                <p className="flex items-center gap-1 text-xs hc-text text-slate-500">
                  <User className="h-3 w-3" /> {s.role}
                </p>
              </div>
            </div>

            <p className="flex items-center gap-1 text-xs hc-text text-slate-500">
              <MapPin className="h-3 w-3" /> {s.location}
            </p>

            <blockquote className="mt-3 flex-1 text-sm leading-relaxed hc-text text-slate-700">
              &ldquo;{s.quote}&rdquo;
            </blockquote>

            <div className="mt-4 rounded-xl bg-primary-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">
                The takeaway
              </p>
              <p className="mt-1 text-sm font-medium text-primary-800">{s.takeaway}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
        <h2 className="text-xl font-bold hc-text text-slate-900">Got a story to tell?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm hc-text text-slate-600">
          In the full version, anyone will be able to share their experience right here. This
          prototype shows what reading those stories will feel like.
        </p>
      </div>
    </div>
  );
}
