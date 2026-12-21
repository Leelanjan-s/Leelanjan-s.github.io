import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { PROFILE } from '../data/resume';

const PIPELINE_STEPS = [
  'Read the scan with Tesseract OCR',
  'Chunk and embed with all-MiniLM-L6-v2',
  'Retrieve per-field context from pgvector',
  'Extract and validate with LangGraph & Pydantic',
  'Send low confidence or empty retrieval to human review',
];

export default function HomePage() {
  useEffect(() => {
    document.title = 'Leelanjan S — Backend & AI Engineer';
  }, []);

  const featuredProjects = PROJECTS.filter((project) => project.featured);

  return (
    <>
      <section id="about" className="hero-grid">
        <div>
          <h1 className="display-title hero-title">
            I build the backend behind learning platforms and AI tools.
          </h1>
          <p className="muted-lead" style={{ marginTop: '1.35rem', maxWidth: '34rem' }}>
            Software engineer at Pace Wisdom, working with Python, Django and FastAPI.
          </p>
          <div className="btn-row">
            <Link to="/projects" className="btn btn-primary">
              See my work
            </Link>
            <a href={`mailto:${PROFILE.email}`} className="btn btn-secondary">
              Get in touch
            </a>
          </div>
        </div>

        <aside aria-label="Document processing pipeline">
          <p className="pipeline-label">How my document pipeline works</p>
          <ol className="pipeline-list">
            {PIPELINE_STEPS.map((step) => (
              <li key={step} className="pipeline-step">
                {step}
              </li>
            ))}
          </ol>
        </aside>
      </section>

      <section aria-label="Selected work" className="project-list">
        {featuredProjects.map((project) => (
          <Link key={project.slug} to={`/projects/${project.slug}`} className="project-row-link">
            <article className="project-row">
              <div>
                <h2 className="project-row-title">{project.title}</h2>
                <p className="project-row-desc">{project.shortDesc}</p>
                <p className="project-row-stack">{project.stack}</p>
                <span className="teal-link">Read the case study</span>
              </div>
              <div className="screenshot-frame">
                <img src={project.thumbnail} alt={project.thumbnailAlt} loading="lazy" />
              </div>
            </article>
          </Link>
        ))}
      </section>
    </>
  );
}
