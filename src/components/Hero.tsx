import { useRef, type PointerEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Hero() {
  const frameRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--sheen-x', `${Math.round(px * 100)}%`);
    el.style.setProperty('--sheen-y', `${Math.round(py * 100)}%`);
    el.style.setProperty('--tilt-x', `${((0.5 - py) * 3.2).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${((px - 0.5) * 3.2).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty('--sheen-x', '28%');
    el.style.setProperty('--sheen-y', '22%');
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">{PROFILE.roleLabel}</span>

          <h1 className="hero-title">
            Hi, I&rsquo;m Pragathi &mdash;
            <br className="hero-br" /> exploring{' '}
            <span className="serif-italic nowrap-accent">machine learning,</span>
            <br className="hero-br" /> Python &amp; computer vision.
          </h1>

          <p className="hero-lead">
            I&rsquo;m a computer science student and developer drawn to practical AI systems
            &mdash; from training and serving neural networks for image classification to building
            thoughtful full-stack web applications that put models in real hands.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              Explore Projects
              <ArrowRight size={15} strokeWidth={1.8} />
            </a>
            <a href="#contact" className="btn-quiet">
              Get in Touch
            </a>
          </div>

          <div className="hero-meta-line" aria-label="Areas of interest">
            <span>Python</span>
            <span className="hero-meta-sep" aria-hidden="true" />
            <span>Deep Learning</span>
            <span className="hero-meta-sep" aria-hidden="true" />
            <span>Data Science</span>
            <span className="hero-meta-sep" aria-hidden="true" />
            <span>Computer Vision</span>
          </div>
        </div>

        <div className="hero-portrait-stage">
          <div className="glass-backing" aria-hidden="true" />

          <div
            ref={frameRef}
            className="glass-frame-outer"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="glass-bevel-edge" aria-hidden="true" />
            <div className="glass-frame-inner">
              <img
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                className="glass-portrait-img"
                width={710}
                height={702}
                loading="eager"
                decoding="async"
              />
              <div className="glass-sheen" aria-hidden="true" />
            </div>
            <div className="glass-caption">
              <span>{PROFILE.name}</span>
              <span>AI &amp; DS Developer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
