import './SectionHeader.css';

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  as?: 'h2' | 'h3';
  align?: 'left' | 'split';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  headingId,
  as = 'h2',
  align = 'left',
}: SectionHeaderProps) {
  const HeadingTag = as;

  return (
    <header
      className={`section-header ${align === 'split' ? 'section-header--split' : ''}`}
    >
      <div className="section-header__meta">
        {index ? <span className="section-header__index">{index}</span> : null}
        <span className="eyebrow">{eyebrow}</span>
        <span className="section-header__line" aria-hidden="true" />
      </div>

      <div className="section-header__body">
        <HeadingTag id={headingId} className="section-header__title">
          {title}
        </HeadingTag>
        {description ? (
          <p className="section-header__description">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
