import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS, isConfiguredUrl } from '../data/portfolio';

export default function Footer() {
  const githubReady = isConfiguredUrl(SOCIAL_LINKS.github.url);
  const linkedinReady = isConfiguredUrl(SOCIAL_LINKS.linkedin.url);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          &copy; {new Date().getFullYear()} {PROFILE.name}. Built cleanly with React &amp;
          TypeScript.
        </span>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certificates</a>
          <a href="#contact">Contact</a>

          {githubReady && (
            <a
              href={SOCIAL_LINKS.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={15} strokeWidth={1.75} />
            </a>
          )}
          {linkedinReady && (
            <a
              href={SOCIAL_LINKS.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={15} strokeWidth={1.75} />
            </a>
          )}

          <a
            href="#top"
            aria-label="Back to top"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
          >
            Top
            <ArrowUp size={13} strokeWidth={1.85} />
          </a>
        </div>
      </div>
    </footer>
  );
}
