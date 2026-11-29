# Misophonia Companion

**A web-based toolkit for sound sensitivity support.**

Misophonia Companion is an original Iowa State University College of Liberal Arts and Sciences Honors creative capstone project. It brings approachable, research-informed information, practical tools, personal reflection, and curated support resources together in one place for people exploring misophonia and sound sensitivity.

The project combines computer science, technical communication, and user-centered design. Its contribution is the integration of educational and interactive features in a single, self-directed toolkit, rather than a new clinical intervention.

## Features

| Feature | Description |
| --- | --- |
| Home | Introduction, feature navigation, and manually controlled gentle reminders. |
| Sound Relief | Locally generated white, pink, and brown noise with adjustable volume, mute, optional preset or custom durations, and session controls. Four exploration pages cover earplugs, headphones, fidget tools, and sound machines. |
| My Journal | Optional guided reflection fields, a five-point intensity rating, entry creation, viewing, editing, deletion, filtering, and sorting. Entries are saved in browser local storage. |
| Learn | Four educational articles covering understanding misophonia, everyday impact, current research, and coping approaches. |
| Find Support | Twelve resources across six categories, including questionnaires, peer support, professional directories, practical tools, research, and education. |
| Information pages | Project background, privacy practices, educational limitations, research references, and image attribution. |

## Design and development

The project progressed from research and requirements gathering through low-fidelity wireframes, high-fidelity Figma designs, implementation, iterative refinement, responsive design, accessibility evaluation, and functional testing. The interface emphasizes predictable interactions, readable content, a consistent visual system, and self-directed exploration.

## Technology

- **React 19 and JavaScript (JSX)** — component-based interface and state management.
- **Vite 8** — development server and production build tooling.
- **React Router 7** — client-side navigation.
- **Tailwind CSS 4** — responsive styling and design tokens.
- **Lucide React** — interface icons.
- **Web Audio API** — browser-generated sound playback and volume control.
- **Web Storage API (localStorage)** — local journal persistence.
- **Node.js test runner and ESLint** — automated functional checks and source linting.
- **Figma** — wireframes, high-fidelity interface design, and component planning.

The application does not require a backend, database, API key, or visitor account. Google Fonts supplies the Manrope and DM Sans typefaces.

## Getting started

Use a current Node.js 22 LTS release (22.13 or later in the 22.x series) or Node.js 24 LTS, with npm. From a local checkout of this repository:

```bash
npm ci
npm run dev
```

Open the local URL displayed in the terminal (usually `http://localhost:5173/`).

### Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm test` | Run the 12 automated functional checks. |
| `npm run lint` | Run the configured ESLint checks. |
| `npm run build` | Generate a production build in `dist/`. |
| `npm run preview` | Preview the production build locally (usually port 4173). |

### Project structure

```text
public/images/                   Logos and optimized product illustrations
src/
  components/                    Shared UI, layout, sound player, and journal components
  data/                          Educational content, resources, tool descriptions, and references
  pages/                         Main pages, exploration pages, articles, and journal views
  utils/                         Noise generation and journal storage utilities
  App.jsx                        Application routes
  main.jsx                       React entry point
  index.css                      Global styles and design tokens
misophonia-functional-checks.mjs  Automated functional checks
vercel.json                      SPA routing configuration for Vercel
```

## Accessibility and evaluation

Accessibility considerations include semantic markup, keyboard navigation, visible focus states, a skip link, descriptive image alternative text, form labels, live announcements, responsive layouts, and reduced-motion support.

Development evaluation included:

- Manual desktop, tablet, and mobile layout testing.
- Manual keyboard testing and Chrome Lighthouse accessibility scores of 100 on each main page tested by the student.
- Twelve passing automated functional tests covering journal defaults, storage and failure handling, filtering and sorting, sound buffer generation, image assets, and resource/article identifiers.
- Manual browser tests for sound switching, timer completion, pause/resume, audio cleanup, journal persistence and stale edits, and navigation.
- Successful ESLint checks, production build, and local production preview.
- WebP optimization of 13 product images, reducing their combined size by approximately 96% in development comparisons.

These results document prototype evaluation, not formal WCAG conformance, clinical validation, or proof of therapeutic effectiveness. Automated audio checks do not establish listening safety.

## Privacy and limitations

Journal entries are stored locally for the same website origin and browser profile. They are not sent to a journal server, encrypted by the journal, synchronized across devices, or automatically backed up. Clearing browser data may remove entries. Do not enter sensitive personal information or treat the journal as a secure health record.

Sound is generated in the browser. Actual listening levels depend on the device, system volume, headphones or speakers, and listening conditions. Use low listening volumes and take breaks. The player percentage does not measure sound exposure. Browser and operating-system behavior may affect background playback.

The site loads Google Fonts and links to external resources. The hosting service may process technical request data. See the application's Privacy and Disclaimer pages for further details.

## Research and image attribution

The Learn articles reference published research and established educational resources. The central Sources page includes research references and image credits, including photographer attribution, reuse license links, modifications, and identification of AI-generated illustrations. Product examples and directory listings are not endorsements.

## Use of AI assistance

Misophonia Companion was conceived, designed, and developed by the student as an original Honors capstone project. AI tools, including OpenAI ChatGPT, were used as supporting resources throughout the development process to assist with content drafting and refinement, software implementation, troubleshooting, and the creation of illustrative images.

The student remained responsible for the project's direction, research, design decisions, implementation, and evaluation. AI-assisted materials were reviewed, revised as needed, and approved by the student, and the website's functionality was tested throughout development.

The toolkit draws on published research and established educational resources but has not been clinically validated. Attribution for AI-generated illustrations is provided on the Sources page.

## Deployment

The project is a client-side Vite single-page application. For Vercel, use the Vite framework preset, the repository root, `npm ci` for installation, `npm run build` for the build command, and `dist` as the output directory. The included `vercel.json` enables direct navigation to React Router paths. No application environment variables are required.

After publishing, verify the production URL, direct article and tool links, image assets, keyboard and mobile navigation, sound playback, and local journal persistence. Localhost journal data will not transfer automatically to the deployed origin.

## Project information

- Iowa State University, College of Liberal Arts and Sciences Honors Program
- Creative capstone: *Misophonia Companion: A Web-Based Toolkit for Sound Sensitivity Support*
- Honors poster presentation: December 9, 2026

## Disclaimer

Misophonia Companion is a student-created educational prototype. It is not intended to diagnose, treat, or replace professional medical, mental health, or audiological guidance. The toolkit has not been clinically validated, and individual experiences and responses to tools vary.
