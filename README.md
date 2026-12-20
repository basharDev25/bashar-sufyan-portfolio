# Bashar Sufyan — Portfolio

A responsive, single-page portfolio for **Bashar Sufyan** (بشار السفياني), an Information Technology student at Taiz University. The page presents verified background information, technology topics, selected training, and the public SlideMind prototype.

![Portfolio home page](docs/screenshots/portfolio-home.png)

## Current scope

- React and TypeScript single-page interface built with Vite and Tailwind CSS v4.
- Dark theme by default with a user-selectable light theme.
- Responsive sections for profile, skills and interests, one verified public project, education, training, and GitHub contact.
- SlideMind project details with a screenshot and a link to its public repository.
- No contact form, email address, CV download, analytics, authentication, or backend API is connected.
- No production domain is configured. Canonical metadata and sitemap entries are intentionally omitted until a real deployment URL is provided.

## Technology

- React 19 and TypeScript
- Vite
- Tailwind CSS v4
- Motion (`motion/react`)
- Lucide icons

The source is a Vite front end. Dependencies from an earlier scaffold that were not used by the portfolio source have been removed; no Gemini or server integration is part of this repository.

## Run locally

Use a supported Node.js release and npm:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For a production build and local preview:

```bash
npm run lint
npm run build
npm run preview
```

The page loads its selected fonts from Google Fonts, so those fonts require an internet connection. The Vercel rewrite in `vercel.json` supports the client-side `/projects/<slug>` route; configure an equivalent SPA fallback if deploying to another static host.

## Repository structure

```text
src/
├── assets/images/       # Original visual assets
├── components/
│   ├── sections/        # Page sections and project detail view
│   └── ui/              # Shared interface components
├── data/                # Verified profile, project, education, and skills data
├── lib/                 # Motion and locale helpers
└── types/               # TypeScript interfaces
public/
├── images/              # Optimized public images used by the page
├── robots.txt
└── sitemap.xml          # Empty until a production domain is configured
docs/screenshots/        # Captures of the running interface
```

## Verified project

- **SlideMind** — a local PDF study-assistant prototype with Gemini-backed page processing when configured. Its implementation, limitations, and current state are documented in the [SlideMind repository](https://github.com/basharDev25/-SlideMind).
- There is no live demo URL in this repository; the project card links to source code only.

## Configuration

The visible profile and project information live in `src/data/site.ts`, `src/data/projects.ts`, `src/data/experience.ts`, and `src/data/skills.ts`. Only public links and information verified or supplied by the owner should be added. No environment variables are needed to run this portfolio UI.

The public site has not been assigned a canonical production URL in this repository. Add a real domain to the document metadata, `robots.txt`, and sitemap only after deployment and domain confirmation.
