import { ArrowUpRight, FileText } from 'lucide-react';
import { CERTIFICATES, HACKATHON } from '../data/portfolio';

export default function Hackathon() {
  const shortlistingCert = CERTIFICATES.find((c) => c.id === HACKATHON.certificateId);

  return (
    <section id="hackathon" className="hackathon-section">
      <div className="container">
        <div className="reveal">
          <span className="eyebrow">Hackathon Experience</span>
          <h2 className="section-heading">
            Building under <span className="serif-italic">real</span> time constraints.
          </h2>
        </div>

        <article className="hackathon-chronicle reveal">
          <div className="hackathon-date-col">
            <span className="hackathon-date">{HACKATHON.date}</span>
            <span className="hackathon-duration">{HACKATHON.duration}</span>
          </div>

          <div className="hackathon-spine" aria-hidden="true" />

          <div className="hackathon-content">
            <span className="hackathon-badge">{HACKATHON.statusLabel}</span>
            <h3 className="hackathon-title">{HACKATHON.event}</h3>
            <p className="hackathon-org">
              Organised by {HACKATHON.organizer} &middot; {HACKATHON.venue}
            </p>

            <p className="hackathon-body">{HACKATHON.description}</p>
            <p className="hackathon-meta-note">{HACKATHON.relatedProjectNote}</p>

            <div className="hackathon-links">
              {shortlistingCert && (
                <a
                  href={shortlistingCert.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-quiet"
                >
                  <FileText size={14} strokeWidth={1.75} />
                  View Shortlisting Certificate (PDF)
                </a>
              )}
              <a href="#project-careercompass" className="btn-quiet">
                See CareerCompass AI
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
