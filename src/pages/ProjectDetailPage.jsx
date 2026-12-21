import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { PROFILE } from '../data/resume';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const shouldReduceMotion = useReducedMotion();
  const [lightboxShot, setLightboxShot] = useState(null);
  const [activeArchStep, setActiveArchStep] = useState(0);

  useEffect(() => {
    document.title = project ? `${project.title} — ${PROFILE.name}` : `Project not found — ${PROFILE.name}`;
    setLightboxShot(null);
    setActiveArchStep(0);
  }, [project]);

  useEffect(() => {
    if (!project?.architecture?.length || shouldReduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveArchStep((prev) => (prev + 1) % project.architecture.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [project, shouldReduceMotion]);

  useEffect(() => {
    if (!lightboxShot) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxShot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxShot]);

  if (!project) {
    return (
      <section>
        <div className="accent-bar" />
        <h1 className="page-title">Project not found</h1>
        <p className="muted-text">The requested case study does not exist.</p>
        <div className="btn-row">
          <Link to="/projects" className="btn btn-outline">
            Back to projects
          </Link>
        </div>
      </section>
    );
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article>
      <div className="detail-top-grid">
        <div>
          <div className="accent-bar" />
          <h1 className="page-title" style={{ marginBottom: '0.85rem' }}>
            {project.title}
          </h1>
          <p className="muted-text" style={{ fontSize: '1.05rem', marginBottom: '1.25rem' }}>
            {project.overview}
          </p>

          <div className="chip-list">
            {project.stackTags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="warm-card detail-card">
            <h2 className="sub-heading">My contribution</h2>
            <p className="muted-text">{project.contribution}</p>
          </div>
        </div>

        <div className="detail-media-card">
          {project.videoEmbedUrl ? (
            <iframe
              className="video-embed"
              src={project.videoEmbedUrl}
              title={`${project.title} demo video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            project.thumbnail && <img src={project.thumbnail} alt={project.thumbnailAlt} />
          )}
        </div>
      </div>

      {project.architecture && (
        <motion.section
          className="section-block"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <div className="accent-bar" />
          <h2 className="section-title">How it fits together</h2>
          <div className="arch-grid" aria-label="Architecture steps">
            {project.architecture.map((step, index) => (
              <motion.div
                key={step}
                className={`arch-step ${!shouldReduceMotion && activeArchStep === index ? 'arch-step-active' : ''}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: shouldReduceMotion ? 0 : index * 0.08 }}
              >
                {step}
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      <section className="section-block detail-two-col">
        <div className="warm-card detail-card" style={{ marginTop: 0 }}>
          <h2 className="sub-heading">The problem</h2>
          <p className="muted-text">{project.problem}</p>
        </div>

        <div className="warm-card detail-card" style={{ marginTop: 0 }}>
          <h2 className="sub-heading">Key features</h2>
          <ul className="exp-bullets" style={{ marginTop: 0 }}>
            {project.features.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
        </div>
      </section>

      {project.screenshots && project.screenshots.length > 0 && (
        <section className="section-block">
          <div className="accent-bar" />
          <h2 className="section-title">Screenshots</h2>
          <div className="gallery-grid">
            {project.screenshots.map((shot) => (
              <button
                key={shot.src}
                type="button"
                className="gallery-btn"
                onClick={() => setLightboxShot(shot)}
              >
                <img src={shot.src} alt={shot.caption} loading="lazy" />
                <div className="gallery-caption">{shot.caption}</div>
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="btn-row" style={{ marginTop: '2rem' }}>
        {project.links.map((item) => (
          <motion.div key={item.url} whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className={`btn ${item.primary ? 'btn-primary' : 'btn-outline'}`}
            >
              {item.label} {item.primary && <span className="btn-arrow" aria-hidden="true">→</span>}
            </a>
          </motion.div>
        ))}
      </div>

      <nav className="prev-next-row" aria-label="Project navigation">
        <Link to={`/projects/${prevProject.slug}`} className="btn btn-outline">
          ← {prevProject.title}
        </Link>
        <Link to={`/projects/${nextProject.slug}`} className="btn btn-outline">
          {nextProject.title} →
        </Link>
      </nav>

      {lightboxShot && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.caption}
          onClick={() => setLightboxShot(null)}
        >
          <div className="lightbox-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-bar">
              <span>{lightboxShot.caption}</span>
              <button type="button" className="lightbox-close" onClick={() => setLightboxShot(null)}>
                Close
              </button>
            </div>
            <img src={lightboxShot.src} alt={lightboxShot.caption} style={{ width: '100%' }} />
          </div>
        </div>
      )}
    </article>
  );
}
