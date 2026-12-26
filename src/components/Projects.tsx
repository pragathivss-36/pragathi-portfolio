import { useState } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import {
  BRAIN_MRI_PIPELINE,
  CAREER_COMPASS_MODULES,
  PROJECTS,
} from '../data/portfolio';

export default function Projects() {
  const [activePipelineIndex, setActivePipelineIndex] = useState(0);
  const [activeModuleId, setActiveModuleId] = useState<string>(CAREER_COMPASS_MODULES[0].id);

  const activeStep = BRAIN_MRI_PIPELINE[activePipelineIndex];
  const activeModule =
    CAREER_COMPASS_MODULES.find((m) => m.id === activeModuleId) ?? CAREER_COMPASS_MODULES[0];

  return (
    <section id="projects" className="projects-section">
      <div className="container projects-heading-band reveal">
        <span className="eyebrow">Featured Projects</span>
        <h2 className="section-heading">
          Selected <span className="serif-italic">work,</span> built end to end.
        </h2>
      </div>

      {/* Spread 01 — Brain MRI Scan (Interactive Inference Pipeline Left, Editorial Right) */}
      <article className="project-spread-one" aria-labelledby="project-brain-mri">
        <div className="container project-layout-one">
          <div className="reveal">
            <div className="showcase-plate">
              <div className="showcase-plate-topbar">
                <span className="showcase-plate-path">
                  <span className="status-dot" aria-hidden="true" />
                  brainMRIscan / app.py
                </span>
                <span>Interactive Walkthrough</span>
              </div>

              <div className="pipeline-steps" role="tablist" aria-label="MRI inference pipeline">
                {BRAIN_MRI_PIPELINE.map((item, idx) => (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={activePipelineIndex === idx}
                    className={`pipeline-step-btn${activePipelineIndex === idx ? ' is-active' : ''}`}
                    onClick={() => setActivePipelineIndex(idx)}
                  >
                    <span className="pipeline-step-num">{item.step}</span>
                    <span className="pipeline-step-name">{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="pipeline-detail-panel" role="tabpanel">
                <div className="pipeline-detail-head">
                  <h4 className="pipeline-detail-title">
                    Step {activeStep.step}: {activeStep.label}
                  </h4>
                  <span className="pipeline-detail-file">{activeStep.file}</span>
                </div>
                <p className="pipeline-detail-text">{activeStep.detail}</p>
              </div>

              <div className="mri-classes-strip">
                <span className="mri-classes-label">Model Output Labels (CLASSES in app.py)</span>
                <div className="mri-classes-grid">
                  {PROJECTS.brainMri.classes.map((label) => (
                    <div key={label} className="mri-class-chip">
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="showcase-footnote">
              Pipeline stages reflect the actual Flask + Keras implementation in the repository.
            </p>
          </div>

          <div className="reveal">
            <div className="project-index-line">
              <span>{PROJECTS.brainMri.index}</span>
              <span>/</span>
              <span>Deep Learning · Computer Vision</span>
            </div>

            <h3 id="project-brain-mri" className="project-title">
              Brain <span className="serif-italic">MRI</span> Scan
            </h3>
            <p className="project-subtitle">{PROJECTS.brainMri.subtitle}</p>

            <p className="project-summary">{PROJECTS.brainMri.summary}</p>
            <p className="project-caveat">{PROJECTS.brainMri.note}</p>

            <div className="project-specs">
              {PROJECTS.brainMri.specs.map((spec) => (
                <div key={spec.label}>
                  <span className="project-spec-label">{spec.label}</span>
                  <span className="project-spec-value">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="project-tags" aria-label="Technologies used">
              {PROJECTS.brainMri.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-actions">
              <a
                href={PROJECTS.brainMri.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                View Live Project
                <ArrowUpRight size={15} strokeWidth={1.85} />
              </a>
              <a
                href={PROJECTS.brainMri.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Code2 size={15} strokeWidth={1.75} />
                Explore Source Code
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Spread 02 — CareerCompass AI (Editorial Left, Module Explorer Right on Mist Band) */}
      <article className="project-spread-two" aria-labelledby="project-careercompass">
        <div className="container project-layout-two">
          <div className="reveal">
            <div className="project-index-line">
              <span>{PROJECTS.careerCompass.index}</span>
              <span>/</span>
              <span>Full-Stack · Applied AI</span>
            </div>

            <h3 id="project-careercompass" className="project-title">
              Career<span className="serif-italic">Compass</span> AI
            </h3>
            <p className="project-subtitle">{PROJECTS.careerCompass.subtitle}</p>

            <p className="project-summary">{PROJECTS.careerCompass.summary}</p>
            <p className="project-caveat">{PROJECTS.careerCompass.note}</p>

            <div className="project-specs">
              {PROJECTS.careerCompass.specs.map((spec) => (
                <div key={spec.label}>
                  <span className="project-spec-label">{spec.label}</span>
                  <span className="project-spec-value">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="project-tags" aria-label="Technologies used">
              {PROJECTS.careerCompass.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-actions">
              <a
                href={PROJECTS.careerCompass.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                View Live Project
                <ArrowUpRight size={15} strokeWidth={1.85} />
              </a>
              <a
                href={PROJECTS.careerCompass.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Code2 size={15} strokeWidth={1.75} />
                Explore Source Code
              </a>
            </div>
          </div>

          <div className="blueprint-col reveal">
            <div className="blueprint-plate">
              <div className="showcase-plate-topbar">
                <span className="showcase-plate-path">
                  <span className="status-dot" aria-hidden="true" />
                  careercompassai / architecture
                </span>
                <span>Module Explorer</span>
              </div>

              <div className="module-tabs" role="tablist" aria-label="CareerCompass AI modules">
                {CAREER_COMPASS_MODULES.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={activeModule.id === mod.id}
                    className={`module-tab-btn${activeModule.id === mod.id ? ' is-active' : ''}`}
                    onClick={() => setActiveModuleId(mod.id)}
                  >
                    {mod.label}
                  </button>
                ))}
              </div>

              <div className="module-detail-box" role="tabpanel">
                <span className="module-detail-label">{activeModule.label}</span>
                <p>{activeModule.detail}</p>
              </div>

              <div className="stack-flow-row" aria-label="System data flow">
                <span className="stack-flow-node">Next.js 14</span>
                <span aria-hidden="true">&rarr;</span>
                <span className="stack-flow-node">FastAPI Routers</span>
                <span aria-hidden="true">&rarr;</span>
                <span className="stack-flow-node">SQLAlchemy DB</span>
                <span aria-hidden="true">+</span>
                <span className="stack-flow-node">OpenRouter LLM</span>
              </div>
            </div>
            <p className="showcase-footnote">
              Features and architecture summarized directly from the repository README and routers.
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
