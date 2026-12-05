import { MotionConfig } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { MotionReveal } from './components/ui/MotionReveal';
import { SectionHeader } from './components/ui/SectionHeader';
import { SkipLink } from './components/ui/SkipLink';
import { AboutSection } from './sections/AboutSection';
import { HeroSection } from './sections/HeroSection';
import { SkillsSection } from './sections/SkillsSection';

interface SectionPlaceholder {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  surface?: boolean;
}

const upcomingSections: SectionPlaceholder[] = [
  {
    id: 'projects',
    index: '03',
    eyebrow: 'Selected Work',
    title: 'Featured projects',
    description:
      'Section shell reserved for Milestone 4 — AgriNuru, SolarFlow and Grocerio Analytics.',
    surface: true,
  },
  {
    id: 'experience',
    index: '04',
    eyebrow: 'Background',
    title: 'Experience & education',
    description:
      'Section shell reserved for Milestone 4 — verified engineering experience and academic credentials.',
  },
  {
    id: 'contact',
    index: '05',
    eyebrow: 'Correspondence',
    title: 'Get in touch',
    description:
      'Section shell reserved for Milestone 4 — direct contact channels and verified correspondence links.',
    surface: true,
  },
];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SkipLink targetId="main-content" />
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <SkillsSection />

        {upcomingSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={`section ${section.surface ? 'section--surface' : ''}`}
            aria-labelledby={`${section.id}-heading`}
          >
            <div className="container">
              <MotionReveal>
                <SectionHeader
                  index={section.index}
                  eyebrow={section.eyebrow}
                  title={section.title}
                  description={section.description}
                  headingId={`${section.id}-heading`}
                  align="split"
                />
              </MotionReveal>
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </MotionConfig>
  );
}
