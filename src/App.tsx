import { profile } from './data/profile';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <main id="main-content" className="section">
        <div className="container stack">
          <span className="eyebrow">{profile.role}</span>
          <h1>{profile.name}</h1>
          <p>{profile.summary}</p>
          <hr className="rule" />
          <div className="cluster">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
