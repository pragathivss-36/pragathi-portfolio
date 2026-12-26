import { PROFILE } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <div className="about-photo-wrap reveal">
          <figure className="about-photo-mat" style={{ margin: 0 }}>
            <img
              src={PROFILE.aboutImage}
              alt={PROFILE.aboutImageAlt}
              width={880}
              height={1270}
              loading="lazy"
            />
            <figcaption className="about-photo-caption">
              {PROFILE.fullNameOnCertificates}
            </figcaption>
          </figure>
        </div>

        <div className="about-prose reveal">
          <span className="eyebrow">About</span>
          <h2 className="section-heading">
            Learning carefully, building <span className="serif-italic">real</span> prototypes.
          </h2>

          <p>
            My work starts with curiosity about how data and models behave outside a notebook.
            I focus primarily on Python programming, Artificial Intelligence, Machine Learning,
            Deep Learning, Data Science, and Computer Vision &mdash; writing clean code and
            deploying projects so people can interact with them directly.
          </p>

          <p>
            Whether loading a Keras convolutional model inside a lightweight Flask service or
            connecting a Next.js interface to a structured FastAPI backend, I prefer honest,
            readable engineering over unnecessary complexity.
          </p>

          <div className="about-facts">
            <div>
              <span className="about-fact-label">Primary Focus</span>
              <span className="about-fact-value">AI, ML &amp; Computer Vision</span>
            </div>
            <div>
              <span className="about-fact-label">Working Languages</span>
              <span className="about-fact-value">Python, C &amp; Java</span>
            </div>
            <div>
              <span className="about-fact-label">How I Build</span>
              <span className="about-fact-value">Hands-on models &amp; deployed apps</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
