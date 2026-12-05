import type { AboutPillar } from '../types/portfolio';

export interface AboutContent {
  index: string;
  eyebrow: string;
  title: string;
  lead: string;
  paragraphs: string[];
  pillarsHeading: string;
  pillars: AboutPillar[];
  colophon: string;
}

export const aboutContent: AboutContent = {
  index: '01',
  eyebrow: 'About',
  title: 'Practical software built with structure',
  lead: 'I am a Software Engineer focused on building reliable, maintainable applications that solve real-world problems.',
  paragraphs: [
    'My work spans frontend interfaces, backend APIs and data-driven tools. I enjoy taking an unclear problem, breaking it into clear components and delivering software that people can use without friction.',
    'I value thoughtful collaboration, readable code and steady learning as technologies evolve. Whether designing a relational schema or refining a user interface, I aim for solutions that remain straightforward to reason about and maintain.',
  ],
  pillarsHeading: 'Engineering Approach',
  pillars: [
    {
      index: '01',
      title: 'Problem-First Thinking',
      description:
        'Grounding technical choices in user workflows, domain constraints and measurable utility.',
    },
    {
      index: '02',
      title: 'Clean Architecture',
      description:
        'Writing clear TypeScript, Python and SQL with well-defined boundaries across data, logic and interface.',
    },
    {
      index: '03',
      title: 'Continuous Learning',
      description:
        'Growing through code review, clear documentation and shared engineering standards.',
    },
  ],
  colophon: 'Full-stack development · Applied AI & data systems',
};
