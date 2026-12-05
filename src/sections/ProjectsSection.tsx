import { ArrowUpRight } from 'lucide-react';
import { featuredProjects, projectsHeading } from '../data/projects';
import type { Project, ProjectMotif } from '../types/portfolio';
import { EditorialButton } from '../components/ui/EditorialButton';
import { MotionReveal } from '../components/ui/MotionReveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Tag } from '../components/ui/Tag';
import './ProjectsSection.css';

function ProjectVisualPlate({ project }: { project: Project }) {
  return (
    <figure
      className="project-plate"
      aria-label={`Abstract editorial illustration for ${project.name}`}
    >
      <div className="project-plate__mat">
        <div className="project-plate__header">
          <span className="project-plate__folio">PLATE {project.index}</span>
          <span className="project-plate__domain">{project.domain}</span>
        </div>

        <div className="project-plate__artwork" aria-hidden="true">
          <ProjectMotifArtwork motif={project.motif} />
        </div>

        <figcaption className="project-plate__footer">
          <span className="project-plate__caption">{project.name}</span>
          <span className="project-plate__stack">
            {project.technologies.slice(0, 3).join(' · ')}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

function ProjectMotifArtwork({ motif }: { motif: ProjectMotif }) {
  if (motif === 'agrinuru') {
    return (
      <div className="motif motif--agrinuru">
        <svg
          viewBox="0 0 280 180"
          className="motif__svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M28 144 C 76 92, 138 92, 252 44"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M28 156 C 88 112, 152 112, 252 68"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="3 4"
          />
          <path
            d="M28 128 C 72 68, 128 64, 214 28"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.65"
          />
          <line x1="28" y1="156" x2="252" y2="156" stroke="currentColor" strokeWidth="0.75" opacity="0.45" />
          <circle cx="58" cy="118" r="4.5" fill="var(--color-bg-primary)" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="144" cy="95" r="3.5" fill="var(--color-taupe)" />
          <circle cx="226" cy="54" r="4.5" fill="var(--color-espresso)" />
        </svg>
        <div className="motif__labels">
          <span>Crop Planning</span>
          <span className="motif__rule" />
          <span>Market Insight</span>
        </div>
      </div>
    );
  }

  if (motif === 'solarflow') {
    return (
      <div className="motif motif--solarflow">
        <svg
          viewBox="0 0 280 180"
          className="motif__svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon
            points="44,146 44,78 140,30 236,78 236,146"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line x1="140" y1="30" x2="140" y2="146" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
          <line x1="92" y1="54" x2="92" y2="146" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
          <line x1="188" y1="54" x2="188" y2="146" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
          <line x1="44" y1="98" x2="236" y2="98" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
          <path
            d="M44 126 Q 92 104, 140 112 T 236 88"
            stroke="var(--color-espresso)"
            strokeWidth="1.25"
          />
          <circle cx="140" cy="112" r="3.5" fill="var(--color-espresso)" />
          <circle cx="204" cy="98" r="3" fill="var(--color-taupe)" />
        </svg>
        <div className="motif__labels">
          <span>Climate State</span>
          <span className="motif__rule" />
          <span>Predictive Model</span>
        </div>
      </div>
    );
  }

  return (
    <div className="motif motif--grocerio">
      <svg
        viewBox="0 0 280 180"
        className="motif__svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="96" cy="84" r="36" stroke="currentColor" strokeWidth="1" />
        <circle cx="164" cy="76" r="28" stroke="currentColor" strokeWidth="1" opacity="0.85" />
        <circle cx="144" cy="122" r="24" stroke="currentColor" strokeWidth="0.85" strokeDasharray="3 3" />
        <line x1="96" y1="84" x2="164" y2="76" stroke="var(--color-espresso)" strokeWidth="1.1" />
        <line x1="96" y1="84" x2="144" y2="122" stroke="currentColor" strokeWidth="0.9" />
        <line x1="164" y1="76" x2="144" y2="122" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="96" cy="84" r="4" fill="var(--color-espresso)" />
        <circle cx="164" cy="76" r="3.5" fill="var(--color-taupe)" />
        <circle cx="144" cy="122" r="3.5" fill="var(--color-bg-primary)" stroke="var(--color-espresso)" strokeWidth="1.25" />
      </svg>
      <div className="motif__labels">
        <span>Basket Sets</span>
        <span className="motif__rule" />
        <span>Association Rules</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="section section--surface projects"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <MotionReveal>
          <SectionHeader
            index={projectsHeading.index}
            eyebrow={projectsHeading.eyebrow}
            title={projectsHeading.title}
            description={projectsHeading.description}
            headingId="projects-heading"
            align="split"
          />
        </MotionReveal>

        <div className="projects__list">
          {featuredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <MotionReveal key={project.id} delay={0.05}>
                <article
                  className={`project-entry ${isReversed ? 'project-entry--reverse' : ''}`}
                  aria-labelledby={`project-${project.id}-title`}
                >
                  <div className="project-entry__content">
                    <div className="project-entry__meta">
                      <span className="project-entry__number">{project.index}</span>
                      <span className="eyebrow">{project.domain}</span>
                    </div>

                    <div className="project-entry__headings">
                      <h3
                        id={`project-${project.id}-title`}
                        className="project-entry__name"
                      >
                        {project.name}
                      </h3>
                      <p className="project-entry__subtitle">{project.title}</p>
                    </div>

                    <p className="project-entry__description">
                      {project.description}
                    </p>

                    <dl className="project-entry__details">
                      <div className="project-entry__detail-row">
                        <dt>Purpose</dt>
                        <dd>{project.purpose}</dd>
                      </div>
                      <div className="project-entry__detail-row">
                        <dt>Engineering Focus</dt>
                        <dd>{project.focus}</dd>
                      </div>
                    </dl>

                    <ul
                      className="project-entry__tags"
                      aria-label={`${project.name} technologies`}
                    >
                      {project.technologies.map((tech) => (
                        <li key={tech}>
                          <Tag variant="default">{tech}</Tag>
                        </li>
                      ))}
                    </ul>

                    <div className="project-entry__actions">
                      {project.links.map((link) => (
                        <EditorialButton
                          key={link.href}
                          href={link.href}
                          external
                          variant="secondary"
                          size="sm"
                          iconRight={<ArrowUpRight size={14} strokeWidth={1.7} />}
                        >
                          {link.label}
                        </EditorialButton>
                      ))}

                      {project.links.length === 0 && project.linkStatusNote ? (
                        <span className="project-entry__link-note">
                          {project.linkStatusNote}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="project-entry__visual">
                    <ProjectVisualPlate project={project} />
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
