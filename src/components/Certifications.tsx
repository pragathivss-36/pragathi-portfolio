import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Maximize2, X } from 'lucide-react';
import { CERTIFICATES, type Certificate } from '../data/portfolio';

export default function Certifications() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="certifications" className="certs-section">
      <div className="container">
        <div className="certs-header reveal">
          <div>
            <span className="eyebrow">Certifications</span>
            <h2 className="section-heading">
              Verified <span className="serif-italic">coursework</span> &amp; credentials.
            </h2>
          </div>
          <p className="skills-intro">
            Original PDF certificates issued to Pragathi. Select any document to inspect a full
            preview or open the file directly.
          </p>
        </div>

        <div className="certs-grid">
          {CERTIFICATES.map((cert) => (
            <article key={cert.id} className="cert-item reveal">
              <button
                type="button"
                className="cert-preview-btn"
                onClick={() => setSelected(cert)}
                aria-label={`Preview ${cert.title}`}
              >
                <img
                  src={cert.previewImage}
                  alt={`Preview of ${cert.title}`}
                  className="cert-preview-img"
                  loading="lazy"
                />
                <span className="cert-preview-overlay" aria-hidden="true">
                  <span className="cert-preview-pill">
                    <Maximize2 size={12} strokeWidth={1.9} />
                    Preview
                  </span>
                </span>
              </button>

              <div className="cert-meta">
                <div className="cert-type-line">
                  <span>{cert.typeLabel}</span>
                  <span>{cert.dateLabel}</span>
                </div>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>

                <div className="cert-links">
                  <a
                    href={cert.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-link"
                  >
                    Open PDF
                    <ArrowUpRight size={13} strokeWidth={1.85} />
                  </a>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-link"
                    >
                      Verify Portal
                      <ArrowUpRight size={13} strokeWidth={1.85} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelected(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3 id="cert-modal-title" className="modal-title">
                {selected.title}
              </h3>
              <button
                type="button"
                className="modal-close"
                aria-label="Close certificate preview"
                onClick={() => setSelected(null)}
              >
                <X size={16} strokeWidth={1.85} />
              </button>
            </div>

            <div className="modal-body">
              <img src={selected.previewImage} alt={selected.title} />
            </div>

            <div className="modal-foot">
              <span className="modal-foot-meta">
                {selected.issuer} &middot; {selected.dateLabel}
                {selected.location ? ` · ${selected.location}` : ''}
              </span>

              <div className="modal-foot-actions">
                <a
                  href={selected.pdfPath}
                  download
                  className="btn-secondary"
                  style={{ padding: '0.55rem 1.05rem', fontSize: '0.74rem' }}
                >
                  <Download size={14} strokeWidth={1.8} />
                  Download
                </a>
                <a
                  href={selected.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '0.55rem 1.05rem', fontSize: '0.74rem' }}
                >
                  Open PDF
                  <ArrowUpRight size={14} strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
