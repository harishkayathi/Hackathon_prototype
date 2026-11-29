# LearnForAll — Inclusive Education Platform

An accessibility-first web app for inclusive education. Built as a hackathon prototype.

## What it does

LearnForAll is built around the idea that **accessibility is the product, not a feature**. Every page includes a floating accessibility panel (bottom-right corner) that lets any visitor:

- **Adjust text size** (S / M / L / XL) — the whole site scales and remembers the choice
- **Switch to a dyslexia-friendly font** (Atkinson Hyperlegible with wider spacing)
- **Enable high-contrast mode** (pure black-on-white with bold focus outlines)
- **Reduce motion** (disables animations and transitions)
- **Turn on a reading guide** (a focus bar that follows the cursor)
- **Read any page aloud** using the browser's built-in text-to-speech

### Pages

- **Home** — hero, feature highlights, category browser, featured resources, community story
- **Resource Library** — 12 curated resources with search and filters (category, audience, format); each resource opens a detail view with read-aloud support
- **Educator Toolkit** — 6 step-by-step strategies with checkable steps and a progress bar (saved in the browser)
- **Stories** — community voices from learners, educators, and families
- **About** — mission, values, and how the accessibility tools work

## Tech stack

- React 18 + TypeScript
- Vite 7
- Tailwind CSS 3
- Lucide React (icons)
- Web Speech API (text-to-speech, no key needed)

## Running locally

```bash
npm install
npm run dev
```

The app starts without any environment variables or secret keys. A `.env.example` file is included with optional placeholders only.

## Running with Docker

```bash
docker-compose up --build
```

The app is served on **port 3000**. Open `http://localhost:3000` in your browser.

## Project structure

```
src/
  components/    # Header, Footer, A11yToolbar, ResourceCard
  context/       # A11yContext (accessibility state), NavContext (routing)
  data/          # content.ts — resources, strategies, stories, categories
  pages/         # HomePage, ResourcesPage, ToolkitPage, StoriesPage, AboutPage
  App.tsx        # root with providers + page router
  index.css      # global styles + accessibility mode CSS
```

## License

Built for a hackathon. All code is original.
