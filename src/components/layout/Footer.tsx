import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { navItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <p className="site-footer__name">{profile.name}</p>
            <p className="site-footer__role">{profile.role}</p>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__github"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            <span className="eyebrow site-footer__nav-heading">Index</span>
            <ul className="site-footer__links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="site-footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <hr className="rule" />

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            &copy; {currentYear} {profile.name}. Crafted with clarity and restraint.
          </p>

          <button
            type="button"
            className="site-footer__top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={14} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
