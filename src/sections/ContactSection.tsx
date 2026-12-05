import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { contactInfo } from '../data/contact';
import { EditorialButton } from '../components/ui/EditorialButton';
import { MotionReveal } from '../components/ui/MotionReveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import './ContactSection.css';

interface ContactChannel {
  id: string;
  label: string;
  displayValue: string;
  href: string;
  external?: boolean;
  icon: 'mail' | 'phone' | 'external';
}

const channels: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
    icon: 'mail',
  },
  {
    id: 'phone',
    label: 'Phone',
    displayValue: contactInfo.phone,
    href: `tel:${contactInfo.phone}`,
    icon: 'phone',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: contactInfo.linkedinLabel,
    href: contactInfo.linkedinUrl,
    external: true,
    icon: 'external',
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: contactInfo.githubLabel,
    href: contactInfo.githubUrl,
    external: true,
    icon: 'external',
  },
];

function ChannelIcon({ kind }: { kind: ContactChannel['icon'] }) {
  if (kind === 'mail') {
    return <Mail size={16} strokeWidth={1.6} />;
  }
  if (kind === 'phone') {
    return <Phone size={16} strokeWidth={1.6} />;
  }
  return <ArrowUpRight size={16} strokeWidth={1.6} />;
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section section--surface contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <MotionReveal>
          <SectionHeader
            index={contactInfo.index}
            eyebrow={contactInfo.eyebrow}
            title={contactInfo.heading}
            headingId="contact-heading"
          />
        </MotionReveal>

        <div className="contact__grid">
          <MotionReveal delay={0.05} className="contact__intro">
            <p className="contact__prompt">{contactInfo.prompt}</p>

            <div className="contact__actions">
              <EditorialButton
                href={`mailto:${contactInfo.email}`}
                variant="primary"
                iconLeft={<Mail size={15} strokeWidth={1.7} />}
              >
                Send an Email
              </EditorialButton>

              <EditorialButton
                href={contactInfo.linkedinUrl}
                external
                variant="secondary"
                iconRight={<ArrowUpRight size={15} strokeWidth={1.7} />}
              >
                LinkedIn
              </EditorialButton>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="contact__directory">
            <div className="contact__directory-header">
              <span className="eyebrow">Direct Channels</span>
            </div>

            <ul className="contact__list" aria-label="Direct contact channels">
              {channels.map((channel) => (
                <li key={channel.id} className="contact__item">
                  <a
                    href={channel.href}
                    className="contact__link"
                    {...(channel.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    <span className="contact__link-text">
                      <span className="eyebrow contact__channel-label">
                        {channel.label}
                      </span>
                      <span className="contact__channel-value">
                        {channel.displayValue}
                      </span>
                    </span>
                    <span className="contact__channel-icon" aria-hidden="true">
                      <ChannelIcon kind={channel.icon} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
