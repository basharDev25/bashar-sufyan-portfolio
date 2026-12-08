# Bashar Sufyan — Software Developer Portfolio

Personal portfolio for **Bashar Ahmed Mohammed Sufyan** (`بشار أحمد محمد سفيان`), designed with a dark, architectural, high-contrast visual system and modular data-driven architecture.

## Tech Stack

- **Framework**: React 19 + TypeScript (strict mode) + Vite
- **Styling**: Tailwind CSS v4 with semantic CSS Variables (Dark Mode default + Light Mode)
- **Motion**: `motion` (`motion/react`) with `prefers-reduced-motion` support
- **Icons**: `lucide-react`
- **Typography**: Outfit (Display), Plus Jakarta Sans (Body), JetBrains Mono (Tabular indices & code)

## Project Structure

```text
src/
├── assets/images/        # Studio visual assets for hero & projects
├── components/
│   ├── sections/         # Navbar, Hero, About, Skills, Projects, ProjectDetail, Experience, Certificates, Contact, Footer
│   └── ui/               # Button, Container, CustomCursor, CvModal, ProjectCard, ProjectVisual, Reveal, SectionHeading, ToastNotice
├── data/
│   ├── experience.ts     # Timeline, Education, and Certificates data
│   ├── projects.ts       # Selected projects & case-study details
│   ├── site.ts           # Personal identity, SEO, stats, social placeholders
│   └── skills.ts         # Categorized skills & technologies
├── lib/
│   ├── i18n.ts           # Localization & RTL-ready dictionary structure
│   └── motion.ts         # Unified animation variants
└── types/
    └── portfolio.ts      # Strict TypeScript interfaces
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (port 3000)
npm run dev

# Run TypeScript type check / lint
npm run lint

# Build production bundle
npm run build
```

## Customization Guide

1. **Personal & Social Links (`src/data/site.ts`)**:
   Replace `YOUR_EMAIL`, `YOUR_GITHUB_URL`, `YOUR_LINKEDIN_URL`, `YOUR_RESUME_URL`, and `YOUR_LOCATION`.
2. **Profile Portrait**:
   Add your photo at `public/images/profile.webp` (or update `profileImage` in `src/data/site.ts`).
3. **Projects (`src/data/projects.ts`)**:
   Update `github` and `demo` URLs, or add new project objects with a unique `slug`.
4. **Education & Certificates (`src/data/experience.ts`)**:
   Replace `YOUR_UNIVERSITY_NAME`, degree details, and certificate credentials.
5. **SEO Canonical URL (`index.html`, `public/robots.txt`, `public/sitemap.xml`)**:
   Replace `https://YOUR_DOMAIN_URL/` with your live production domain.

## Deployment

Ready for zero-config static deployment on **Vercel**:

- Build Command: `npm run build`
- Output Directory: `dist`
- SPA Rewrite: For direct deep-links like `/projects/hydro-smart`, include a Vercel rewrite to `/index.html` (configured in `vercel.json`).
