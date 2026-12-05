import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { EditorialButton } from '../components/ui/EditorialButton';
import { MotionReveal } from '../components/ui/MotionReveal';
import { Tag } from '../components/ui/Tag';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__content">
          <MotionReveal immediate delay={0.04}>
            <div className="hero__eyebrow-row">
              <span className="eyebrow">SOFTWARE ENGINEER</span>
              <span className="hero__eyebrow-rule" aria-hidden="true" />
            </div>
          </MotionReveal>

          <MotionReveal immediate delay={0.1}>
            <p className="hero__name">{profile.name}</p>
            <h1 id="hero-heading" className="hero__headline">
              Building thoughtful
              <br />
              <em>software systems</em>
              <br />
              for practical impact.
            </h1>
          </MotionReveal>

          <MotionReveal immediate delay={0.18}>
            <p className="hero__intro">{profile.summary}</p>
          </MotionReveal>

          <MotionReveal immediate delay={0.24}>
            <div className="hero__actions">
              <EditorialButton
                href="#projects"
                variant="primary"
                iconRight={<ArrowRight size={15} strokeWidth={1.7} />}
              >
                Explore My Work
              </EditorialButton>

              <EditorialButton href="#contact" variant="secondary">
                Get in Touch
              </EditorialButton>

              <EditorialButton
                href={profile.githubUrl}
                external
                variant="ghost"
                iconRight={<ArrowUpRight size={15} strokeWidth={1.7} />}
              >
                GitHub
              </EditorialButton>
            </div>
          </MotionReveal>

          <MotionReveal immediate delay={0.3}>
            <div className="hero__focus" aria-label="Core engineering disciplines">
              <Tag variant="subtle">Full-Stack Engineering</Tag>
              <Tag variant="subtle">Applied AI</Tag>
              <Tag variant="subtle">Data-Driven Systems</Tag>
            </div>
          </MotionReveal>
        </div>

        <MotionReveal immediate delay={0.16} className="hero__visual-wrap">
          <figure
            className="hero__portrait-frame"
            aria-label="Reserved editorial frame for Vane Meta Apeli portrait or original visual"
          >
            <div className="hero__portrait-mat">
              <span className="hero__corner hero__corner--tl" aria-hidden="true" />
              <span className="hero__corner hero__corner--tr" aria-hidden="true" />
              <span className="hero__corner hero__corner--bl" aria-hidden="true" />
              <span className="hero__corner hero__corner--br" aria-hidden="true" />

              <div className="hero__portrait-center">
                <span className="hero__monogram" aria-hidden="true">
                  VMA
                </span>
                <span className="hero__plate-label">
                  Portrait &middot; Original Visual
                </span>
              </div>

              <figcaption className="hero__portrait-caption">
                <span className="hero__caption-name">{profile.name}</span>
                <span className="hero__caption-role">{profile.role}</span>
              </figcaption>
            </div>
          </figure>
        </MotionReveal>
      </div>
    </section>
  );
}
