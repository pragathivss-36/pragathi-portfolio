import { SKILL_GROUPS } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="skills-header reveal">
          <div>
            <span className="eyebrow">Technical Skills</span>
            <h2 className="section-heading">
              Tools &amp; <span className="serif-italic">foundations</span> I work with.
            </h2>
          </div>
          <p className="skills-intro">
            Grouped honestly by discipline rather than arbitrary ratings &mdash; reflecting the
            languages, libraries, and modeling concepts used in my coursework and projects.
          </p>
        </div>

        <div className="skills-ledger">
          {SKILL_GROUPS.map((group) => (
            <div key={group.index} className="skill-row reveal">
              <div className="skill-index">{group.index}</div>

              <div>
                <h3 className="skill-category-title">{group.category}</h3>
                <p className="skill-category-desc">{group.summary}</p>
              </div>

              <div className="skill-items-list">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <p className="skill-item-name">
                      <span className="skill-item-dot" aria-hidden="true" />
                      {item.name}
                    </p>
                    <p className="skill-item-context">{item.context}</p>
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
