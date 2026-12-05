# HyperLearn

**Learn your way. Prove it for real.**

HyperLearn is an AI-powered adaptive learning platform for practical, job-ready skills. It adapts lessons, practice, pacing, accessibility and AI tutoring to each learner's *evidence*, explains every change, and turns practice into verifiable proof of skill. Inclusive by default, it never asks for or guesses a diagnosis.

- **Competition category:** Education (EdTech) · **SDG 4.5** (equal access) and **SDG 4.4** (skills for work)
- **First market:** Bangladesh (Bangla + English)
- **Product spec:** [`HyperLearn-PRD-v2.0.md`](./HyperLearn-PRD-v2.0.md)

> This repository is the **frontend prototype** for the competition. Every backend and AI response is simulated in the browser with realistic latency (see `src/mock/api.ts`), so the full experience can be tried without an account or server.

---

## Try it

**Live demo:** _https://hyperlearn-ai.netlify.app/_

Press **Shift + D** (or the small **Demo** button, bottom left) to open the **Demo guide**, which jumps to any scene of the walkthrough and can reset the demo.

### 5-minute demo script (PRD §14.3)

| # | Scene | What to show |
|---|---|---|
| 1 | **Landing** `/` | The closed learning loop diagram; "Display & support" panel changes font, size, contrast and language instantly |
| 2 | **Onboarding** `/start` | Pick *Junior Automation Developer* (demand shown), set preferences, take the 5-question diagnostic with confidence ratings, see the personal path |
| 3 | **Home** `/home` | One "next step" with **Why this?** and **Choose something else**; energy check-in changes the recommendation |
| 4 | **Focus session** `/session` | Distraction-free block: warm-up, explanation in 4 formats (incl. read-aloud with highlighted transcript), practice, tutor with the 6-step help ladder |
| 5 | **Adaptation** | Answer two loop questions wrong: HyperLearn suggests a shorter block with a worked example, shows the evidence, and lets you accept or decline |
| 6 | **Build** `/build` | Describe a solution by voice in Bangla-English → AI builds *exactly* what you said, bug included → tests fail → you fix your own description → tests pass → oral explanation check |
| 7 | **Progress** `/progress` | Attempted / demonstrated / verified; AI assistance labelled; confidence vs results; log of every adaptation |
| 8 | **Mentor view** `/mentor` | Cohort heatmap, evidence-backed alerts with human actions, held AI items that can be disabled for the whole cohort |
| 9 | **Verify** `/verify/hl-basics-2c91` | Employer verifies an Open Badges 3.0 credential in under a minute |

---

## What's in the prototype

| Area | Features | PRD |
|---|---|---|
| Goal & path | Career-goal selection with demand data, BNQF/ESCO mapping, prerequisites in plain language, offline download | FR-1, FR-15, FR-21 |
| Preferences | Language, text size (to 200%), line spacing, 4 fonts (Atkinson Hyperlegible, Lexend, OpenDyslexic, system), light/dark/high contrast, reduced motion, calmer screens, read-aloud speed, nudges; **changeable mid-lesson** | FR-2, §10 |
| Diagnostic | Low-stakes, skippable, confidence-rated placement | §4.1 |
| Explained recommendations | "Why this?" with reason, evidence and expected benefit; one-tap override | FR-4, FR-12 |
| Focus blocks | Minimal UI, hideable/pausable timer, Esc to exit, gentle capped nudges, break screen with breathing guide | FR-18, §4.2 |
| Multiple representations | In short · Worked example · Step-by-step trace · Listen (real browser TTS with synced transcript) | FR-5, FR-9 |
| AI tutor | 6-step help ladder, streaming responses, grounded-source citation, report button, refuses graded work | FR-6, §8 |
| Speech-to-code | Real browser speech recognition (with sample clip fallback), editable transcript, interpreted requirement, plan, code built as described, sandbox tests, oral check | FR-10 |
| Authorship labels | Learner-authored · AI suggestion · AI-generated · Learner-edited AI output · Independently verified | §8.3 |
| Spaced review | Interleaved cards with "due because" reasons, FSRS-style intervals, defer without penalty | FR-11 |
| Progress | Three distinct competency states, calibration chart, adaptation history | §4.4 |
| Portfolio & credentials | Learner-controlled visibility, Open Badges 3.0 verification with raw JSON-LD | FR-16 |
| Mock interview | Technical and behavioural, voice or text, optional timer, feedback that quotes the learner | FR-17 |
| Mentor dashboard | Heatmap, misconceptions, alerts with traceable evidence, "was this useful?", held-item review | FR-14, FR-19 |
| Data & privacy | Preferences shown apart from evidence, granular consent, **real JSON export**, delete | FR-13, §11 |
| PWA | Installable; app shell cached for offline use | FR-21 |

## Accessibility

Designed for WCAG 2.2 AA and UDL 3.0, with ADHD and dyslexia-friendly patterns:

- Every route passes an automated **axe-core** audit (WCAG 2.0/2.1/2.2 A + AA rules).
- Full keyboard use: skip link, visible focus rings, focus moves to the page title on navigation, number keys answer multiple choice, Esc exits a session.
- 44 px touch targets, no drag-only actions, no autoplay, no time limits (every timer can be paused or hidden).
- Screen-reader support: semantic landmarks, labelled controls, live regions for AI responses and test results, text alternatives for charts and the heatmap.
- Respects the device's reduced-motion setting, plus an in-app toggle.
- Two visual registers: lively explore pages, and a **single-task Focus mode** with no navigation, side panels or notifications.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript, Vite |
| Styling | Tailwind CSS v4 with CSS-variable design tokens (themes switch live) |
| Accessible primitives | Radix UI (dialogs, switches, radio groups, tabs, toggles) |
| State | Zustand with localStorage persistence |
| Motion | Motion (Framer), disabled under reduced motion |
| Code editor | CodeMirror 6 (lazy-loaded) |
| Speech | Web Speech API (speech synthesis + recognition) |
| PWA | vite-plugin-pwa (Workbox) |
| Hosting | Netlify |

### From prototype to production

`src/mock/api.ts` mirrors the planned FastAPI endpoints (`/next-step`, `/diagnostic/score`, `/speech-to-code/interpret`, `/sandbox/run`, `/credentials/verify`, …). To go live, replace it with the generated OpenAPI client described in PRD §12; the UI does not change.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

Requires Node 20.19+ (Node 22 or 24 recommended).

## Deploy (Netlify)

`netlify.toml` already sets the build command, publish folder and SPA redirect.

**Option A: connect the GitHub repo (recommended).** Netlify → *Add new site* → *Import an existing project* → GitHub → pick this repo → *Deploy*. Every push to `main` redeploys automatically.

**Option B: drag and drop.** Run `npm run build`, then drag the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop). (The SPA redirect is included in the build via `public/_redirects`.)

## Project structure

```
src/
  components/   AppShell, A11yPanel, Tutor, Question, WhyThis, DemoDirector, ui primitives
  pages/        Landing, Onboarding, Home, Pathway, Session, Build, Review, Progress,
                Portfolio, Verify, Mentor, DataPage, Interview
  mock/         data.ts (seeded content) and api.ts (simulated backend)
  store/        prefs.ts (learner preferences) and progress.ts (learning evidence), kept separate
  hooks/        useSpeech.ts (TTS + STT)
  lib/          i18n (English/Bangla), helpers
```

## License

MIT. See [LICENSE](./LICENSE).
