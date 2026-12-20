import type { SkillGroup } from '../types/portfolio';

/** Topics the owner listed or technologies present in the public SlideMind project; no proficiency levels are implied. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Languages and frameworks used or being learned for web projects.',
    icon: 'layout',
    span: 'wide',
    items: [
      { name: 'HTML', description: 'Web page structure', focus: 'Markup' },
      { name: 'CSS', description: 'Web page presentation', focus: 'Styling' },
      { name: 'JavaScript', description: 'Browser and application scripting', focus: 'Language' },
      { name: 'PHP', description: 'Server-side web development', focus: 'Language' },
      { name: 'Tailwind CSS', description: 'Utility-first styling', focus: 'CSS framework' },
      { name: 'React', description: 'UI library used in SlideMind', focus: 'Project stack' },
      { name: 'TypeScript', description: 'Typed JavaScript used in SlideMind', focus: 'Project stack' },
    ],
  },
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Programming languages the owner listed as interests or skills.',
    icon: 'terminal',
    span: 'normal',
    items: [
      { name: 'Python', description: 'Programming and data work', focus: 'Language' },
      { name: 'C++', description: 'Programming', focus: 'Language' },
      { name: 'Java', description: 'Programming', focus: 'Language' },
      { name: 'C#', description: 'Programming', focus: 'Language' },
    ],
  },
  {
    id: 'databases-and-data',
    title: 'Databases & Data',
    subtitle: 'Data technologies and areas of interest.',
    icon: 'database',
    span: 'normal',
    items: [
      { name: 'SQL', description: 'Query language', focus: 'Database' },
      { name: 'MySQL', description: 'Relational database', focus: 'Database' },
      { name: 'SQLite', description: 'Embedded relational database', focus: 'Database' },
      { name: 'Data Analysis', description: 'Area of interest', focus: 'Data' },
      { name: 'Data Cleaning', description: 'Area of interest', focus: 'Data' },
    ],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    subtitle: 'Development, design, and project tools.',
    icon: 'wrench',
    span: 'normal',
    items: [
      { name: 'Git', description: 'Version control', focus: 'Tool' },
      { name: 'GitHub', description: 'Code hosting and collaboration', focus: 'Platform' },
      { name: 'VS Code', description: 'Code editor', focus: 'Tool' },
      { name: 'XAMPP', description: 'Local web development stack', focus: 'Tool' },
      { name: 'Roboflow', description: 'Computer vision platform', focus: 'Platform' },
      { name: 'Figma', description: 'Interface design tool', focus: 'Design' },
    ],
  },
  {
    id: 'ai-iot-it',
    title: 'AI, IoT & IT Interests',
    subtitle: 'Areas the owner is interested in exploring.',
    icon: 'cpu',
    span: 'wide',
    items: [
      { name: 'Gemini API', description: 'Used by the public SlideMind project', focus: 'Project stack' },
      { name: 'Internet of Things (IoT)', description: 'Area of interest', focus: 'Interest' },
      { name: 'Networking', description: 'Area of interest', focus: 'Interest' },
      { name: 'Technical Support', description: 'Area of interest', focus: 'Interest' },
    ],
  },
];
