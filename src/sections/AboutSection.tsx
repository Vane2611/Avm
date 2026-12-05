import { aboutContent } from '../data/about';
import { MotionReveal } from '../components/ui/MotionReveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section
      id="about"
      className="section section--surface about"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <MotionReveal>
          <SectionHeader
            index={aboutContent.index}
            eyebrow={aboutContent.eyebrow}
            title={aboutContent.title}
            headingId="about-heading"
          />
        </MotionReveal>

        <div className="about__grid">
          <MotionReveal delay={0.06} className="about__narrative">
            <p className="about__lead">{aboutContent.lead}</p>

            <div className="about__paragraphs">
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="about__body">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about__colophon">
              <span className="about__colophon-mark" aria-hidden="true" />
              <span className="about__colophon-text">{aboutContent.colophon}</span>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12} className="about__pillars-panel">
            <div className="about__pillars-header">
              <span className="eyebrow">{aboutContent.pillarsHeading}</span>
            </div>

            <ol className="about__pillars-list">
              {aboutContent.pillars.map((pillar) => (
                <li key={pillar.index} className="about__pillar">
                  <span className="about__pillar-index" aria-hidden="true">
                    {pillar.index}
                  </span>
                  <div className="about__pillar-copy">
                    <h3 className="about__pillar-title">{pillar.title}</h3>
                    <p className="about__pillar-desc">{pillar.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
