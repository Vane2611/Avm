import { skillGroups, skillsHeading } from '../data/skills';
import { MotionReveal } from '../components/ui/MotionReveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Tag } from '../components/ui/Tag';
import './SkillsSection.css';

export function SkillsSection() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-heading">
      <div className="container">
        <MotionReveal>
          <SectionHeader
            index={skillsHeading.index}
            eyebrow={skillsHeading.eyebrow}
            title={skillsHeading.title}
            description={skillsHeading.description}
            headingId="skills-heading"
            align="split"
          />
        </MotionReveal>

        <div className="skills__ledger">
          {skillGroups.map((group, idx) => (
            <MotionReveal
              key={group.id}
              delay={idx * 0.04}
              className="skills__row"
            >
              <div className="skills__category">
                <span className="skills__index" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="skills__category-title">{group.category}</h3>
              </div>

              <ul className="skills__tags" aria-label={group.category}>
                {group.items.map((item) => (
                  <li key={item}>
                    <Tag variant="subtle">{item}</Tag>
                  </li>
                ))}
              </ul>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
