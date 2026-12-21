import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProjectBySlug } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    document.title = project ? `${project.title} — Leelanjan S` : 'Project not found — Leelanjan S';
  }, [project]);

  if (!project) {
    return (
      <section>
        <h1 className="display-title page-title">Project not found</h1>
        <p className="muted-lead" style={{ marginTop: '1rem' }}>
          The requested case study does not exist.
        </p>
        <div className="btn-row">
          <Link to="/projects" className="btn btn-secondary">
            Back to all work
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article>
      <header className="detail-hero">
        <Link to="/projects" className="teal-link" style={{ marginBottom: '1.25rem' }}>
          All projects
        </Link>
        <h1 className="display-title page-title">{project.title}</h1>
        <p className="muted-lead" style={{ marginTop: '0.85rem', maxWidth: '46rem' }}>
          {project.overview}
        </p>
      </header>

      {project.videoEmbedUrl ? (
        <div className="detail-media">
          <iframe
            className="video-embed"
            src={project.videoEmbedUrl}
            title={`${project.title} demo video`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        project.screenshots?.[0] && (
          <div className="detail-media">
            <img
              src={project.screenshots[0].src}
              alt={project.screenshots[0].caption}
              style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', objectPosition: 'top left' }}
            />
          </div>
        )
      )}

      <div className="detail-sections">
        <section className="detail-row">
          <h2 className="section-heading">The problem</h2>
          <div className="detail-row-body">
            <p>{project.problem}</p>
          </div>
        </section>

        <section className="detail-row">
          <h2 className="section-heading">Key features</h2>
          <div className="detail-row-body">
            <ul className="detail-bullets">
              {project.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>
        </section>

        {project.architecture && (
          <section className="detail-row">
            <h2 className="section-heading">Architecture</h2>
            <div className="detail-row-body">
              <div className="arch-flow" aria-label="System architecture flow">
                {project.architecture.map((node, index) => (
                  <span key={node} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="arch-node">{node}</span>
                    {index < project.architecture.length - 1 && (
                      <span className="arch-arrow" aria-hidden="true">
                        -&gt;
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="detail-row">
          <h2 className="section-heading">My contribution</h2>
          <div className="detail-row-body">
            <p>{project.contribution}</p>
          </div>
        </section>

        <section className="detail-row">
          <h2 className="section-heading">Built with</h2>
          <div className="detail-row-body">
            <p>{project.stack}</p>
          </div>
        </section>

        {project.screenshots && project.screenshots.length > 0 && (
          <section className="detail-row">
            <h2 className="section-heading">Screenshots</h2>
            <div className="detail-row-body">
              <div className="gallery-grid">
                {project.screenshots.map((shot) => (
                  <figure key={shot.src} className="gallery-card" style={{ margin: 0 }}>
                    <img src={shot.src} alt={shot.caption} loading="lazy" />
                    <figcaption className="gallery-caption">{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {project.walkthroughPlan && (
          <section className="detail-row">
            <h2 className="section-heading">Walkthrough video plan</h2>
            <div className="detail-row-body">
              <ul className="detail-bullets">
                {project.walkthroughPlan.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {project.links && project.links.length > 0 && (
          <section className="detail-row">
            <h2 className="section-heading">Links</h2>
            <div className="detail-row-body" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              {project.links.map((item) => (
                <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="teal-link">
                  {item.label}
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
