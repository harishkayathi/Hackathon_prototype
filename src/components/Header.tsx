import { GraduationCap, Menu, X } from 'lucide-react';
import { A11yToolbar } from '@/components/A11yToolbar';
import { useState } from 'react';
import { useNav, PageId } from '@/context/NavContext';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'resources', label: 'Resource Library' },
  { id: 'toolkit', label: 'Teacher Toolkit' },
  { id: 'stories', label: 'Stories' },
  { id: 'about', label: 'About' },
];

export function Header() {
  const { page, navigate } = useNav();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (p: PageId) => {
    navigate(p);
    setMenuOpen(false);
  };

  return (
    <header className="hc-surface sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-8xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-2.5 focus-visible:outline-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="flex flex-col items-start leading-none">
            <span className="text-lg font-bold hc-text text-slate-900">LearnForAll</span>
            <span className="text-[11px] font-medium hc-text text-slate-500">
              Inclusive Education
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.filter((item) => item.id !== 'about').map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              aria-current={page === item.id ? 'page' : undefined}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                page === item.id
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          <A11yToolbar inline />
          <button
            type="button"
            onClick={() => go('about')}
            aria-current={page === 'about' ? 'page' : undefined}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
              page === 'about'
                ? 'bg-primary-50 text-primary-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            About
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-4 py-2 md:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.filter((item) => item.id !== 'about').map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              aria-current={page === item.id ? 'page' : undefined}
              className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                page === item.id
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="relative mt-1 border-t border-slate-100 pt-1">
            <A11yToolbar inline />
          </div>
          <button
            type="button"
            onClick={() => go('about')}
            aria-current={page === 'about' ? 'page' : undefined}
            className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
              page === 'about'
                ? 'bg-primary-50 text-primary-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            About
          </button>
        </nav>
      )}
    </header>
  );
}
