import { educationHeading, educationItems } from '../data/education';
import { MotionReveal } from '../components/ui/MotionReveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import './EducationSection.css';

export function EducationSection() {
  return (
    <section
      id="education"
      className="section education"
      aria-labelledby="education-heading"
    >
      <div className="container">
        <MotionReveal>
          <SectionHeader
            index={educationHeading.index}
            eyebrow={educationHeading.eyebrow}
            title={educationHeading.title}
            headingId="education-heading"
          />
        </MotionReveal>

        <div className="education__ledger">
          {educationItems.map((item) => (
            <MotionReveal key={item.id} delay={0.05} className="education__entry">
              <div className="education__period-col">
                <span className="education__period">{item.period}</span>
                <span className="eyebrow education__label">Degree Programme</span>
              </div>

              <div className="education__details-col">
                <h3 className="education__credential">{item.credential}</h3>
                <p className="education__institution">{item.institution}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
