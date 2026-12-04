# Misophonia Companion

**A web-based toolkit for sound sensitivity support.**

Developed by **Hailey Akinsola** as an original Iowa State University College of Liberal Arts and Sciences Honors creative capstone project.

Misophonia Companion brings approachable, research-informed information, practical tools, personal reflection, and curated support resources together in one place for people exploring misophonia and sound sensitivity.

The project combines computer science, technical communication, and user-centered design. Its contribution is the integration of educational and interactive features in a single, self-directed toolkit, rather than a new clinical intervention.

**Live website:** [Misophonia Companion](https://misophonia-companion.vercel.app/)

## Features

| Feature | Description |
| --- | --- |
| Home | Introduction, feature navigation, and manually controlled gentle reminders. |
| Sound Relief | Locally generated white, pink, and brown noise with adjustable volume, mute, optional preset or custom durations, and session controls. Four exploration pages cover earplugs, headphones, fidget tools, and sound machines. |
| My Journal | Optional guided reflection fields, a five-point intensity rating, entry creation, viewing, editing, deletion, filtering, and sorting. Entries are saved in browser local storage. |
| Learn | Four educational articles covering understanding misophonia, everyday impact, current research, and coping approaches. |
| Find Support | Twelve resources across six categories, including questionnaires, peer support, professional directories, practical tools, research, and education. |
| Information pages | Project background, privacy practices, educational limitations, research references, and image attribution. |

### Future feature previews

The current prototype also includes two interface elements that illustrate planned extensions:

- **Custom audio upload:** The Sound Relief page indicates where visitors may eventually be able to upload their own background sounds. Audio upload is not currently available.
- **AI-assisted conversational journaling:** The My Journal page links to a static concept preview at `/journal/conversation` with a fictional conversation, text and voice input controls, and a journal draft creation option. The preview demonstrates the intended experience, but the input controls and draft creation are disabled. No AI service is connected, and no microphone access is requested.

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
- Manual keyboard testing and Chrome Lighthouse accessibility scores of 100 on each main page tested.
- WebAIM's WAVE evaluation tool was used for additional accessibility testing, where seven documented pages received an AIM score of 10/10, with zero detected accessibility or contrast errors. Each page had one redundant-link alert associated with the logo and Home navigation link sharing a destination. Both links were retained to support familiar navigation patterns.
- Twelve passing automated functional tests covering journal defaults, storage and failure handling, filtering and sorting, sound buffer generation, image assets, and resource/article identifiers.
- Manual browser tests for sound switching, timer completion, pause/resume, audio cleanup, journal persistence and stale edits, and navigation.
- Successful ESLint checks, production build, and local production preview.
- WebP optimization of 13 product images, reducing their combined size by approximately 96% in development comparisons.

These results document developer-led prototype evaluation, not a formal usability study, WCAG conformance, clinical validation, or proof of therapeutic effectiveness. Automated audio checks do not establish listening safety.

### Cross-browser and device testing

Additional manual testing confirmed sound playback in Chrome, Safari, and Firefox on desktop computers, as well as Safari and Chrome on iPad and iPhone.

Testing on iPhone identified a platform-specific limitation: Silent Mode can prevent Web Audio playback from being audible through the built-in speaker. Playback was successful with Silent Mode disabled and through Bluetooth headphones.

Cross-device testing also identified a rendering inconsistency in the original SVG logo on Safari. The header was updated to use a high-resolution PNG to provide more consistent rendering across browsers.

## Privacy and limitations

Journal entries are stored locally for the same website origin and browser profile. They are not sent to a journal server, encrypted by the journal, synchronized across devices, or automatically backed up. Clearing browser data may remove entries. Do not enter sensitive personal information or treat the journal as a secure health record.

Sound is generated in the browser. Actual listening levels depend on the device, system volume, headphones or speakers, and listening conditions. Use low listening volumes and take breaks. The player percentage does not measure sound exposure. Browser and operating-system behavior may affect background playback.

The conversational journaling preview uses a fictional, static conversation. It does not collect messages, record audio, send information to an AI provider, or create journal entries.

The site loads Google Fonts and links to external resources. Vercel, the hosting provider, may process technical request data. See the application's Privacy and Disclaimer pages for further details.

## Research and image attribution

The Learn articles reference published research and established educational resources. The central Sources page includes research references and image credits, including photographer attribution, reuse license links, modifications, and identification of AI-generated illustrations. Product examples and directory listings are not endorsements.

## Future development opportunities

The current prototype demonstrates the toolkit's core functionality and design. Future development could build on this foundation in the following areas:

### Sound Relief

- **Expanded sound options:** Offer additional background sounds, such as nature sounds, ambient sounds, and other noise types, to give visitors more choices based on their preferences.
- **Custom audio upload:** Allow visitors to use their own audio files with the existing volume, duration, and playback controls. Explore local file processing to avoid unnecessary uploads to external services. 

### My Journal

- **AI-assisted conversational journaling:** Introduce an optional text- or voice-based assistant that allows users to describe their experiences naturally rather than completing each journal field manually. The assistant could ask optional follow-up questions and organize the user's responses into an editable journal draft. Users would review, revise, and approve the draft before saving it. The planned assistant would support personal reflection, not provide clinical advice, diagnosis, or treatment. The current static concept preview demonstrates this intended interaction.
- **Journal patterns and insights:** Explore optional summaries and visualizations that help individuals reflect on recurring situations, intensity ratings, feelings, and coping strategies over time, without interpreting these patterns as clinical findings.
- **Journal export and backup:** Explore user-controlled options for exporting, backing up, and restoring journal entries.

### Research, content, and evaluation

- **Professional collaboration:** Seek feedback from misophonia researchers and qualified clinicians to further evaluate the educational content, safety considerations, and scope of the toolkit.
- **Usability evaluation:** Conduct usability studies with the intended audience to better understand how individuals navigate the website, use its tools, and perceive its usefulness in everyday situations.
- **Continued accessibility evaluation:** Expand manual testing with assistive technologies, such as screen readers, and seek feedback from users with disabilities.
- **Ongoing content development:** Update educational articles, coping information, and support resources as research and available services evolve.

### User accounts and personalization

- **Optional user accounts:** Introduce account creation, sign-in, and personal profiles while maintaining access to the toolkit without requiring an account.
- **Personalized experience:** Allow users to save preferred background sounds, playback settings, educational articles, and support resources for easier access during future visits.
- **Cross-device access:** Explore secure synchronization of journal entries, saved resources, and personal preferences across devices.
- **Content updates and notifications:** Offer optional notifications or email updates when new articles, resources, or significant research developments are added.
- **Account and privacy management:** Give users control over their personal information, stored data, account deletion, and communication preferences.

Any future AI or voice functionality would require careful consideration of privacy, consent, data retention, accuracy, accessibility, and user control. 

## Use of AI assistance

I conceived, designed, and developed Misophonia Companion as my original Honors capstone project. I used AI tools, including OpenAI ChatGPT, as supporting resources throughout the development process to assist with content drafting and refinement, software implementation, troubleshooting, and the creation of illustrative images.

I remained responsible for the project's direction, research, design decisions, implementation, and evaluation. I reviewed, revised as needed, and approved AI-assisted materials and tested the website's functionality throughout development.

The toolkit draws on published research and established educational resources but has not been clinically validated. Attribution for AI-generated illustrations is provided on the Sources page.

## Deployment

The project is a client-side Vite single-page application hosted on Vercel at [misophonia-companion.vercel.app](https://misophonia-companion.vercel.app/).

For Vercel, use the Vite framework preset, the repository root, `npm ci` for installation, `npm run build` for the build command, and `dist` as the output directory. The included `vercel.json` enables direct navigation to React Router paths. No application environment variables are required.

With the repository connected to Vercel, pushes to the production branch trigger new deployments. After publishing an update, verify the production URL, direct article and tool links, image assets, keyboard and mobile navigation, sound playback, and local journal persistence. Localhost journal data will not transfer automatically to the deployed origin.

## Project information

- **Creator and developer:** Hailey Akinsola
- **Institution:** Iowa State University
- **College:** College of Liberal Arts and Sciences
- **Program:** University Honors Program
- **Majors:** Technical Communication and Computer Science
- **Faculty advisor:** Eric J. York, Department of English
- **Project type:** Individual creative Honors capstone
- **Project title:** *Misophonia Companion: A Web-Based Toolkit for Sound Sensitivity Support*
- **Honors poster presentation:** December 9, 2026

## Acknowledgments

Thank you to my project advisor, Eric J. York, for his guidance, feedback, and encouragement throughout the development of Misophonia Companion.

## Disclaimer

Misophonia Companion is a student-created educational prototype. It is not intended to diagnose, treat, or replace professional medical, mental health, or audiological guidance. The toolkit has not been clinically validated, and individual experiences and responses to tools vary.
