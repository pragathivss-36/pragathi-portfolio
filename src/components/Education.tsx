import { EDUCATION } from '../data/portfolio';

export default function Education() {
  return (
    <section
      id="education"
      className="skills-section"
      style={{ borderBottom: '1px solid var(--line)' }}
    >
      <div className="container">
        <div className="skills-header reveal">
          <div>
            <span className="eyebrow">Education</span>
            <h2 className="section-heading">
              Academic <span className="serif-italic">background.</span>
            </h2>
          </div>
        </div>

        <div className="skills-ledger">
          {EDUCATION.map((entry) => (
            <div key={entry.index} className="skill-row reveal">
              <div className="skill-index">{entry.index}</div>

              <div>
                <h3 className="skill-category-title">{entry.degree}</h3>
                <p className="skill-category-desc">{entry.institution}</p>
              </div>

              <div className="skill-items-list">
                {entry.details.map((detail) => (
                  <div key={detail.label}>
                    <span className="about-fact-label">{detail.label}</span>
                    <span className="about-fact-value">{detail.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
