import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'hydro-smart',
    slug: 'hydro-smart',
    title: 'HYDRO SMART',
    subtitle: 'Smart Water Monitoring System',
    category: 'IoT & Telemetry Dashboard',
    filterGroup: 'IoT & Systems',
    year: 'Project 01',
    featured: true,
    description:
      'An intelligent water quality and level monitoring system powered by ESP32 and multi-sensor hardware, paired with a real-time web dashboard for visualization, control, and alerts.',
    overview:
      'HYDRO SMART bridges embedded hardware sensing with a structured web interface. Built around an ESP32 microcontroller and dedicated water sensors, the system tracks water levels and quality indicators and streams readings to a centralized monitoring dashboard.',
    problem:
      'Manual water tank inspection and water quality checks are reactive and error-prone, often leading to undetected level drops, overflow, or quality degradation.',
    solution:
      'Designed an integrated hardware-to-web pipeline where ESP32 sensor nodes sample readings continuously and transmit structured telemetry to an operator dashboard with threshold alerts and control triggers.',
    features: [
      'Real-time water level and sensor telemetry display',
      'ESP32 microcontroller sensor acquisition pipeline',
      'Automated threshold warning and alert states',
      'Remote monitoring and pump/control interface concepts',
    ],
    challenges:
      'Balancing stable sensor calibration and low-latency data updates while keeping the web dashboard clear and immediately readable under alert conditions.',
    outcome:
      'Delivered an end-to-end IoT monitoring prototype demonstrating reliable sensor integration and clear operator visibility.',
    technologies: ['ESP32', 'IoT', 'Sensors', 'Dashboard', 'Web Technologies'],
    image: '/src/assets/images/project_hydro_smart_1796739440337.jpg',
    visualType: 'image',
    github: 'YOUR_GITHUB_URL',
    demo: 'YOUR_DEMO_URL',
  },
  {
    id: 'slidemind',
    slug: 'slidemind',
    title: 'SlideMind',
    subtitle: 'AI-Powered PDF Study Assistant',
    category: 'AI & Document Intelligence',
    filterGroup: 'Web & AI',
    year: 'Project 02',
    description:
      'A study platform helping students analyze lecture slides and academic PDFs with AI—supporting structured extraction, translation, clear explanations, and concise summaries.',
    overview:
      'SlideMind transforms dense academic PDFs and lecture decks into structured study material. Using client-side PDF processing paired with the Gemini API, students can extract key concepts, translate sections, and generate clear explanations.',
    problem:
      'Students often spend hours manually parsing lengthy lecture slides and multi-language academic documents without a unified workspace for comprehension.',
    solution:
      'Built a React and TypeScript interface that ingests PDF documents, segments content cleanly, and coordinates Gemini API prompts for contextual explanations, translation, and summaries.',
    features: [
      'PDF document parsing and slide-by-slide context extraction',
      'AI-powered concept explanation and structured summarization',
      'Multi-language translation support for academic study',
      'Clean, distraction-free study workspace layout',
    ],
    challenges:
      'Preserving document structure and academic accuracy across varied PDF layouts while maintaining responsive interaction during AI generation.',
    outcome:
      'Created a practical academic productivity workflow showcasing structured document handling and modern AI integration.',
    technologies: ['React', 'AI', 'PDF Processing', 'Gemini API', 'TypeScript'],
    image: '/src/assets/images/project_slidemind_1796739440551.jpg',
    visualType: 'image',
    github: 'YOUR_GITHUB_URL',
    demo: 'YOUR_DEMO_URL',
  },
  {
    id: 'sahim',
    slug: 'sahim',
    title: 'SAHIM',
    subtitle: 'Student Academic Hub',
    category: 'Academic Web Platform',
    filterGroup: 'Web & AI',
    year: 'Project 03',
    description:
      'A digital academic hub built to organize coursework, streamline resources, and improve the day-to-day university student experience.',
    overview:
      'SAHIM centralizes core student workflows—courses, study resources, schedules, and academic updates—into one coherent web experience tailored to university life.',
    problem:
      'Academic materials, announcements, and study tools are frequently fragmented across messaging apps, shared folders, and separate portals.',
    solution:
      'Architected a structured web hub focused on clear information hierarchy, rapid navigation, and clean modular views for student tasks and academic resources.',
    features: [
      'Centralized academic resource and course organization',
      'Clean navigation tailored to daily student workflows',
      'Responsive layout for desktop and mobile campus access',
      'Modular architecture ready for institutional expansion',
    ],
    challenges:
      'Designing an interface that accommodates diverse academic data without overwhelming students with cluttered dashboards.',
    outcome:
      'Established a cohesive platform concept prioritizing clarity, accessibility, and practical academic utility.',
    technologies: ['Web Platform', 'UI/UX', 'TypeScript', 'Responsive Architecture'],
    image: '/src/assets/images/project_sahim_1796739440879.jpg',
    visualType: 'image',
    github: 'YOUR_GITHUB_URL',
    demo: 'YOUR_DEMO_URL',
  },
  {
    id: 'engiconnect',
    slug: 'engiconnect',
    title: 'EngiConnect',
    subtitle: 'Academic & Engineering Social Platform',
    category: 'Community & Collaboration',
    filterGroup: 'Web & AI',
    year: 'Project 04',
    description:
      'A focused social and academic collaboration platform designed for engineering students and technical practitioners to share projects, questions, and knowledge.',
    overview:
      'EngiConnect connects engineering students and builders in a structured community environment centered around technical discussions, academic collaboration, and peer learning.',
    problem:
      'General social platforms bury technical discussions under noise, making sustained engineering knowledge sharing difficult for students.',
    solution:
      'Designed an academic-first social platform with structured technical threads, user profiles, and topic-focused discovery tailored to engineering disciplines.',
    features: [
      'Discipline-oriented technical discussions and posts',
      'Structured academic and engineering peer networking',
      'Clean editorial reading layout for technical content',
      'Authentication and role-ready architectural foundation',
    ],
    challenges:
      'Balancing familiar social interaction patterns with the clarity and signal-to-noise ratio expected in an engineering community.',
    outcome:
      'Built a purposeful community platform blueprint geared toward collaborative engineering education.',
    technologies: ['Web Technologies', 'Authentication', 'Community UI', 'APIs'],
    image: '/src/assets/images/project_engiconnect_1796739441259.jpg',
    visualType: 'image',
    github: 'YOUR_GITHUB_URL',
    demo: 'YOUR_DEMO_URL',
  },
  {
    id: 'coffee-shop-management',
    slug: 'coffee-shop-management',
    title: 'Coffee Shop Management System',
    subtitle: 'Desktop Point-of-Sale & Operations Application',
    category: 'Desktop Software',
    filterGroup: 'Desktop & Engineering',
    year: 'Project 05',
    description:
      'A desktop management application built with C# and .NET Windows Forms for managing café orders, menu items, billing records, and relational database storage.',
    overview:
      'Coffee Shop Management System is a native Windows desktop application crafted to handle daily café operations—from point-of-sale order entry and receipt calculation to inventory and database persistence.',
    problem:
      'Small café counters often rely on disconnected spreadsheets or manual tallies, slowing order checkout and complicating inventory tracking.',
    solution:
      'Implemented a structured C# .NET Windows Forms client backed by a relational database for deterministic CRUD operations, order billing, and operational reporting.',
    features: [
      'Order builder and automated billing calculation',
      'Menu item and inventory database management',
      'Relational data persistence and transaction records',
      'Clear Windows Forms operator interface',
    ],
    challenges:
      'Structuring clean separation between desktop UI forms and database access logic so order workflows remain fast and maintainable.',
    outcome:
      'Delivered a dependable desktop application demonstrating object-oriented C# design and relational database integration.',
    technologies: ['C#', '.NET', 'Windows Forms', 'Database'],
    visualType: 'svg-blueprint',
    github: 'YOUR_GITHUB_URL',
    demo: 'YOUR_DEMO_URL',
  },
  {
    id: 'dsp-digital-filters',
    slug: 'dsp-digital-filters',
    title: 'Digital Signal Processing Project',
    subtitle: 'Comparative Analysis of FIR and IIR Digital Filters Using Python',
    category: 'Signal Processing & Scientific Computing',
    filterGroup: 'Desktop & Engineering',
    year: 'Project 06',
    description:
      'An engineering analysis project evaluating FIR and IIR digital filter design, frequency response, phase behavior, and computational tradeoffs in Python.',
    overview:
      'This project systematically compares Finite Impulse Response (FIR) and Infinite Impulse Response (IIR) digital filters using Python scientific libraries—inspecting magnitude response, phase linearity, transition sharpness, and filter order requirements.',
    problem:
      'Selecting between FIR and IIR architectures in signal processing requires balancing phase distortion, computational cost, stability, and stopband attenuation.',
    solution:
      'Developed reproducible Python scripts using NumPy, SciPy, and Matplotlib to synthesize, apply, and visualize FIR (windowed/equiripple) and IIR (Butterworth/Chebyshev) filters on test signals.',
    features: [
      'FIR vs. IIR magnitude and phase response comparisons',
      'Filter order and computational complexity evaluation',
      'Time-domain and frequency-domain signal visualization',
      'Reproducible scientific workflow in Python',
    ],
    challenges:
      'Aligning design specifications fairly across filter families so comparisons accurately reflect stability and phase tradeoffs.',
    outcome:
      'Produced a clear comparative study backed by quantitative plots and reproducible Python signal-processing scripts.',
    technologies: ['Python', 'NumPy', 'SciPy', 'Matplotlib', 'Signal Processing'],
    visualType: 'svg-dsp',
    github: 'YOUR_GITHUB_URL',
    demo: 'YOUR_DEMO_URL',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
