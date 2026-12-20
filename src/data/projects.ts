import type { ProjectItem } from '../types/portfolio';

/** Only public projects that can be verified are included in this portfolio. */
export const projectsData: ProjectItem[] = [
  {
    id: 'slidemind',
    slug: 'slidemind',
    title: 'SlideMind',
    subtitle: 'PDF Study Assistant Prototype',
    category: 'AI-assisted PDF learning',
    filterGroup: 'Web & AI',
    year: 'In development',
    featured: true,
    description:
      'A browser-based prototype for importing lecture PDFs, previewing and navigating pages, and requesting structured Arabic study material from Gemini.',
    overview:
      'SlideMind accepts PDF documents, renders pages with PDF.js, stores document data in the browser, and can send page text and a rendered page image through an Express endpoint for Gemini analysis.',
    problem:
      'The project explores a page-by-page workflow for students who want to review lecture PDFs alongside AI-generated study notes.',
    solution:
      'The current implementation combines a React and TypeScript interface, browser-side PDF processing and storage, and a small Node.js/Express endpoint for Gemini requests.',
    features: [
      'PDF upload and page preview (PDF files up to 100 MB)',
      'PDF page rendering, selectable-text extraction, and navigation',
      'Browser-local document storage using IndexedDB',
      'Optional Gemini output for Arabic translation, explanations, key points, terms, summaries, and exam-focused questions',
    ],
    challenges:
      'AI processing requires a configured Gemini API key and depends on the selected model, provider availability, and quota.',
    outcome:
      'The public repository contains a runnable local prototype. No hosted demo is documented, and unsupported formats such as PPTX and DOCX are not implemented.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'PDF.js', 'IndexedDB', 'Express', 'Gemini API'],
    image: '/images/slidemind-dashboard.png',
    visualType: 'image',
    github: 'https://github.com/basharDev25/-SlideMind',
    demo: '',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
