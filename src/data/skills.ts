import type { SkillGroup } from '../types/portfolio';

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Component architecture, responsive systems, and accessible UI craft.',
    icon: 'layout',
    span: 'wide',
    items: [
      { name: 'HTML', description: 'Semantic markup & accessible document structure', focus: 'Core' },
      { name: 'CSS', description: 'Modern layout systems, Grid, Flexbox & custom properties', focus: 'Core' },
      { name: 'JavaScript', description: 'ES6+, asynchronous flows & browser APIs', focus: 'Core' },
      { name: 'TypeScript', description: 'Strict static typing & scalable interfaces', focus: 'Primary' },
      { name: 'React', description: 'Modular hooks, state composition & rendering craft', focus: 'Primary' },
      { name: 'Next.js', description: 'Full-stack React routing, SSR & metadata', focus: 'Framework' },
      { name: 'Tailwind CSS', description: 'Tokenized design systems & utility precision', focus: 'Styling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Services',
    subtitle: 'Server logic, API design, and secure application access.',
    icon: 'server',
    span: 'normal',
    items: [
      { name: 'Node.js', description: 'Runtime services, tooling & server endpoints', focus: 'Runtime' },
      { name: 'PHP', description: 'Server-side web scripting & dynamic backends', focus: 'Backend' },
      { name: 'APIs', description: 'RESTful design, integration & structured payloads', focus: 'Architecture' },
      { name: 'Authentication', description: 'Session flows, access control & identity guards', focus: 'Security' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational schema design and structured querying.',
    icon: 'database',
    span: 'normal',
    items: [
      { name: 'MySQL', description: 'Relational modeling, joins & web persistence', focus: 'RDBMS' },
      { name: 'SQL Server', description: 'Enterprise relational storage & desktop integration', focus: 'RDBMS' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Multi-paradigm problem solving across desktop, systems, and analysis.',
    icon: 'terminal',
    span: 'normal',
    items: [
      { name: 'Java', description: 'Object-oriented principles & structured applications', focus: 'OOP' },
      { name: 'C#', description: '.NET desktop apps, Windows Forms & business logic', focus: '.NET' },
      { name: 'Python', description: 'Scientific computing, DSP analysis & automation', focus: 'Data & Scripts' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tooling',
    subtitle: 'Version control, collaborative workflows, and daily environments.',
    icon: 'wrench',
    span: 'normal',
    items: [
      { name: 'Git', description: 'Branching, history hygiene & collaborative workflows', focus: 'VCS' },
      { name: 'GitHub', description: 'Repositories, pull requests & project hosting', focus: 'Platform' },
      { name: 'VS Code', description: 'Primary web & TypeScript development environment', focus: 'Editor' },
      { name: 'Visual Studio', description: '.NET & C# desktop engineering IDE', focus: 'IDE' },
    ],
  },
  {
    id: 'other',
    title: 'Systems, Design & AI',
    subtitle: 'Cross-disciplinary fundamentals that connect software to real users.',
    icon: 'cpu',
    span: 'wide',
    items: [
      { name: 'Networking', description: 'Protocol fundamentals, HTTP flows & IoT connectivity', focus: 'Infrastructure' },
      { name: 'UI/UX', description: 'Visual hierarchy, spacing discipline & usability', focus: 'Design' },
      { name: 'AI Tools', description: 'Gemini API integration & AI-assisted workflows', focus: 'Applied AI' },
    ],
  },
];
