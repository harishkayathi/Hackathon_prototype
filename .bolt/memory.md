# Project memory

## Product intent & audience

- Hackathon prototype submission (not full product; full version built at finale)
- Submission deadline: 30 Nov, 11:59 pm; single submission only
- Audience: hackathon judges/reviewers who start the app via Docker and open the exposed port
- App idea/purpose not yet specified by user

## Brand personality & voice

- Not yet defined; depends on app idea (pending user input)

## Visual design & UX direction

- Aesthetic direction comes from `.bolt/prompt` (beautiful, non-cookie-cutter, production-worthy)
- Tailwind CSS classes for styling; Lucide React for icons
- React hooks and JSX syntax expected
- No additional UI theme or icon packages unless absolutely necessary or user-requested
- Import project modules via `@/` path alias (maps to `src/`)

## Decisions, constraints & rationale

- Framework: Vite + React (`vite-react`)
- Must include `docker-compose.yml` with exposed ports (e.g., `3000:3000`) so app shows main screen, not default server page
- App must start without any secret keys (OpenAI, Google, etc.); features needing keys can show "key not set" message
- If env vars used, include `.env.example` with placeholders; app must start without a `.env` file
- 300+ lines of original code required; starter template with minor changes will not pass
- GitHub repo must be public
- Live link optional
- Submission is one-time only

## Open questions & assumptions

- App idea/purpose undetermined — asked user for input this turn
- Assume no backend initially; prototype may be frontend-only unless user specifies otherwise
- Assume single-page app served by Vite dev/preview server inside Docker unless complexity demands more
- Port choice (3000 vs. default Vite 5173) to be confirmed when app is built