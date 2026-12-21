import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';

export default function ProjectsPage() {
  useEffect(() => {
    document.title = 'Selected work — Leelanjan S';
  }, []);

  return (
    <section>
      <h1 className="display-title page-title" style={{ marginBottom: '2.25rem' }}>
        Selected work
      </h1>

      <div className="project-list">
        {PROJECTS.map((project) => (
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
      </div>
    </section>
  );
}
