import { GraduationCap, Heart, Github } from 'lucide-react';
import { useNav, PageId } from '@/context/NavContext';

const LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'resources', label: 'Resource Library' },
  { id: 'toolkit', label: 'Teacher Toolkit' },
  { id: 'stories', label: 'Stories' },
  { id: 'about', label: 'About' },
];

export function Footer() {
  const { navigate } = useNav();
  return (
    <footer className="hc-surface mt-20 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-8xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
                <GraduationCap className="h-4 w-4" />
              </span>
              <span className="text-base font-bold hc-text text-slate-900">LearnForAll</span>
            </div>
            <p className="max-w-xs text-sm hc-text text-slate-600">
              Built so every learner, teacher, and family can join in. Accessibility is baked in,
              not bolted on.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <h3 className="mb-3 text-sm font-semibold hc-text text-slate-900">Explore</h3>
            <ul className="space-y-2">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => navigate(l.id)}
                    className="hc-link text-sm text-slate-600 transition hover:text-primary-600"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Note */}
          <div>
            <h3 className="mb-3 text-sm font-semibold hc-text text-slate-900">
              About this build
            </h3>
            <p className="mb-3 text-sm hc-text text-slate-600">
              A hackathon prototype that puts inclusive design into practice — text controls,
              read-aloud, high contrast, and more.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hc-link inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 transition hover:text-primary-600"
            >
              <Github className="h-4 w-4" /> View source
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row">
          <p className="text-xs hc-text text-slate-500">
            © {new Date().getFullYear()} LearnForAll · Made for every learner
          </p>
          <p className="flex items-center gap-1 text-xs hc-text text-slate-500">
            Made with <Heart className="h-3 w-3 text-primary-500" /> for every learner
          </p>
        </div>
      </div>
    </footer>
  );
}
