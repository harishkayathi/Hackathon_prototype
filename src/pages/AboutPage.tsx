import { Accessibility, Heart, Target, Users, BookOpen, Code } from 'lucide-react';

const values = [
  {
    icon: Users,
    title: 'Include first, always',
    text: 'Every feature works for the widest range of learners from the very first click. Accessibility is the starting point, not a box to tick.',
  },
  {
    icon: Target,
    title: 'Practical, not preachy',
    text: 'Stuff a busy teacher or parent can actually use in minutes — not a semester of training.',
  },
  {
    icon: Heart,
    title: 'Blame the design, not the kid',
    text: 'Instead of asking what is wrong with the student, we ask what is in the way. Then we move it.',
  },
  {
    icon: BookOpen,
    title: 'Grounded in real evidence',
    text: 'Resources draw on Universal Design for Learning, structured literacy, and proven accessibility standards.',
  },
];

const builtWith = [
  'React + TypeScript',
  'Tailwind CSS',
  'Vite',
  'Lucide Icons',
  'Web Speech API',
  'No keys needed',
];

export function AboutPage() {
  return (
    <div className="animate-fade-up mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
          <Accessibility className="h-3.5 w-3.5" /> About this project
        </span>
        <h1 className="mt-4 text-3xl font-bold hc-text text-slate-900 sm:text-4xl">
          Accessibility is the product, not a checkbox
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg hc-text text-slate-600">
          LearnForAll is a working prototype. The idea is simple: the tools that make learning
          accessible — text sizing, high contrast, dyslexia-friendly fonts, read-aloud, reading
          guides — should not be hidden in a settings menu. They should be front and center, one tap
          away, for everyone.
        </p>
      </header>

      {/* Mission */}
      <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold hc-text text-slate-900">Why we built this</h2>
        <p className="mt-3 leading-relaxed hc-text text-slate-700">
          More than 240 million kids around the world have a disability that shapes how they learn.
          But most learning materials are designed for an "average" student who does not really
          exist. LearnForAll flips that around. We start from the edges — vision, hearing, motor,
          cognitive, sensory — and build inward. Turns out, when you design for the margins,
          everyone benefits.
        </p>
        <p className="mt-3 leading-relaxed hc-text text-slate-700">
          The little accessibility button in the corner of every page is not a plugin or an
          afterthought. It is the heart of the whole thing. The resource library, teacher toolkit,
          and community stories all follow the same rule: keep it practical, keep it inclusive, keep
          the door open.
        </p>
      </section>

      {/* Values */}
      <section className="mb-10">
        <h2 className="mb-5 text-xl font-bold hc-text text-slate-900">What we care about</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((v) => (
            <div
              key={v.title}
              className="hc-surface rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <v.icon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-semibold hc-text text-slate-900">{v.title}</h3>
              <p className="mt-2 text-sm hc-text text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How the tools work */}
      <section className="mb-10 rounded-2xl bg-gradient-to-br from-accent-50 to-primary-50 p-6 sm:p-8">
        <h2 className="text-xl font-bold hc-text text-slate-900">How the access tools work</h2>
        <ol className="mt-4 space-y-3">
          {[
            'Tap the accessibility icon floating in the bottom-right corner.',
            'Pick a text size — S, M, L, or XL. The whole site scales and remembers your choice.',
            'Flip on high contrast for crisp black on white with bold outlines.',
            'Switch to the dyslexia-friendly font for wider letters and more space.',
            'Press play and the page reads itself out loud, using your browser voice.',
            'Turn on the reading guide for a focus bar that follows your cursor around.',
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-600 text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 text-sm hc-text text-slate-700">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Tech */}
      <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold hc-text text-slate-900">
          <Code className="h-5 w-5 text-primary-600" /> Built with
        </h2>
        <div className="flex flex-wrap gap-2">
          {builtWith.map((t) => (
            <span
              key={t}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium hc-text text-slate-700"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      <p className="pb-6 text-center text-sm hc-text text-slate-500">
        LearnForAll is a hackathon prototype. The full version will add accounts, community
        submissions, and a bigger library — all built on the same foundation: access first.
      </p>
    </div>
  );
}
