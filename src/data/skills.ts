import type { SkillGroup } from '../types/portfolio';

export const skillsHeading = {
  index: '02',
  eyebrow: 'Capabilities',
  title: 'Skills & technologies',
  description:
    'Core languages, frameworks and development tools I use to build full-stack web applications and data-oriented software.',
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'frontend',
    category: 'Frontend Development',
    items: ['React', 'Bootstrap', 'Responsive Web Design'],
  },
  {
    id: 'backend',
    category: 'Backend Development',
    items: ['Django', 'Django REST Framework', 'FastAPI'],
  },
  {
    id: 'databases',
    category: 'Databases',
    items: ['PostgreSQL', 'SQLite'],
  },
  {
    id: 'tools',
    category: 'Tools & Development',
    items: ['Git', 'GitHub', 'VS Code', 'REST APIs'],
  },
];
