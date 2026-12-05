import type { Project } from '../types/portfolio';

export const projectsHeading = {
  index: '03',
  eyebrow: 'Selected Work',
  title: 'Featured projects',
  description:
    'Software engineering and data-focused projects spanning agricultural decision support, predictive environmental systems and retail transaction analysis.',
};

export const featuredProjects: Project[] = [
  {
    id: 'agrinuru',
    index: '01',
    name: 'AgriNuru',
    title: 'An Intelligent Crop-to-Market Decision Support System for Smallholder Farmers',
    domain: 'Agricultural Decision Support',
    description:
      'A decision-support system designed to help smallholder farmers make more informed crop production and market-related decisions.',
    purpose:
      'Smallholder farmers often navigate fragmented guidance across planting choices and market timing. AgriNuru is structured to bring production planning and market decision support together in a single accessible workflow.',
    focus:
      'Developing the React and TypeScript client alongside a Python and Django REST Framework API architecture, with PostgreSQL planned for relational persistence.',
    technologies: [
      'React',
      'TypeScript',
      'Django REST Framework',
      'Python',
      'PostgreSQL (planned)',
    ],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/Vane2611/AgriNuru',
        kind: 'github',
      },
    ],
    motif: 'agrinuru',
  },
  {
    id: 'solarflow',
    index: '02',
    name: 'SolarFlow',
    title: 'AI-Powered Predictive Greenhouse Management System',
    domain: 'Predictive Greenhouse Systems',
    description:
      'A greenhouse management project focused on using data and predictive techniques to support better greenhouse monitoring and management decisions.',
    purpose:
      'Maintaining steady growing conditions depends on anticipating shifts before they affect crop health. SolarFlow explores how structured environmental data and predictive modelling can guide greenhouse management.',
    focus:
      'Integrating a React and TypeScript interface with a Python and FastAPI service, SQLAlchemy data models and Random Forest predictive techniques.',
    technologies: [
      'React',
      'TypeScript',
      'FastAPI',
      'Python',
      'SQLAlchemy',
      'Random Forest',
    ],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/GIW2026Hackathon/SolarFlow',
        kind: 'github',
      },
    ],
    motif: 'solarflow',
  },
  {
    id: 'grocerio-analytics',
    index: '03',
    name: 'Grocerio Analytics',
    title: 'Grocery Market Basket Analysis',
    domain: 'Retail & Data Analytics',
    description:
      'A data analytics project exploring grocery transaction patterns and product associations to identify relationships between products frequently purchased together.',
    purpose:
      'Understanding co-purchase behaviour across retail baskets helps reveal meaningful product pairings for merchandising and assortment analysis.',
    focus:
      'Preparing transaction datasets in Python with Pandas, applying association rule mining and presenting recurring product relationships through clear visual analysis.',
    technologies: [
      'Python',
      'Pandas',
      'Association Rule Mining',
      'Data Analysis',
      'Data Visualization',
    ],
    links: [],
    motif: 'grocerio',
    linkStatusNote: 'Repository link pending verification',
  },
];
