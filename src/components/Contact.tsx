import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { CONTACT, SOCIAL_LINKS, isConfiguredUrl } from '../data/portfolio';

export default function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable; user can still select text or use direct links
    }
  };

  const githubReady = isConfiguredUrl(SOCIAL_LINKS.github.url);
  const linkedinReady = isConfiguredUrl(SOCIAL_LINKS.linkedin.url);

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="reveal">
          <span className="eyebrow">Contact Me</span>
          <h2 className="section-heading">
            Start a <span className="serif-italic">conversation.</span>
          </h2>
          <p className="contact-lead">
            For project discussions, collaboration, internships, or questions about anything
            shown here, reach out directly by email or phone. Every button below opens a real
            compose window or dialer &mdash; no placeholder forms.
          </p>
        </div>

        <div className="contact-list reveal">
          {/* Email Row */}
          <div className="contact-row">
            <span className="contact-row-label">Email</span>
            <span className="contact-value">{CONTACT.email}</span>
            <div className="contact-row-actions">
              <a
                href={CONTACT.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Mail size={15} strokeWidth={1.8} />
                Compose in Gmail
                <ArrowUpRight size={14} strokeWidth={1.85} />
              </a>

              <a href={CONTACT.mailtoUrl} className="contact-fallback">
                Use default mail app
              </a>

              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(CONTACT.email, 'email')}
              >
                {copiedField === 'email' ? (
                  <>
                    <Check size={13} strokeWidth={2} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.8} />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Phone Row */}
          <div className="contact-row">
            <span className="contact-row-label">Phone</span>
            <span className="contact-value">{CONTACT.phoneDisplay}</span>
            <div className="contact-row-actions">
              <a href={CONTACT.telUrl} className="btn-secondary">
                <Phone size={15} strokeWidth={1.8} />
                Call {CONTACT.phoneDisplay}
              </a>

              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(CONTACT.phoneDisplay, 'phone')}
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check size={13} strokeWidth={2} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.8} />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Profiles Row */}
          <div className="contact-row">
            <span className="contact-row-label">Profiles</span>
            <div className="social-row">
              {githubReady ? (
                <a
                  href={SOCIAL_LINKS.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <Github size={16} strokeWidth={1.75} />
                  {SOCIAL_LINKS.github.label}
                  <ArrowUpRight size={13} strokeWidth={1.8} />
                </a>
              ) : (
                <span
                  className="social-pill is-pending"
                  title="Update SOCIAL_LINKS.github.url in src/data/portfolio.ts"
                  aria-disabled="true"
                >
                  <Github size={16} strokeWidth={1.75} />
                  {SOCIAL_LINKS.github.label} &mdash; pending URL
                </span>
              )}

              {linkedinReady ? (
                <a
                  href={SOCIAL_LINKS.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <Linkedin size={16} strokeWidth={1.75} />
                  {SOCIAL_LINKS.linkedin.label}
                  <ArrowUpRight size={13} strokeWidth={1.8} />
                </a>
              ) : (
                <span
                  className="social-pill is-pending"
                  title="Update SOCIAL_LINKS.linkedin.url in src/data/portfolio.ts"
                  aria-disabled="true"
                >
                  <Linkedin size={16} strokeWidth={1.75} />
                  {SOCIAL_LINKS.linkedin.label} &mdash; pending URL
                </span>
              )}
            </div>

            {(!githubReady || !linkedinReady) && (
              <p className="social-note">
                Placeholder URLs are centralized in src/data/portfolio.ts for one-line updates.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
