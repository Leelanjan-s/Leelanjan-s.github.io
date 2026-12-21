import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';
import { PROFILE } from '../data/resume';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.title = `Projects — ${PROFILE.name}`;
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section>
      <div className="accent-bar" />
      <h1 className="page-title">Projects</h1>

      <div className="filter-row" role="group" aria-label="Filter projects by category">
        {PROJECT_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid-two">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.slug}
            layout={!shouldReduceMotion}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: shouldReduceMotion ? 0 : index * 0.05, ease: 'easeOut' }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          >
            <Link to={`/projects/${project.slug}`} className="project-card">
              {project.thumbnail && (
                <div className="project-thumb">
                  <img src={project.thumbnail} alt={project.thumbnailAlt} loading="lazy" />
                </div>
              )}
              <h2 className="project-card-title">{project.title}</h2>
              <p className="project-card-desc">{project.cardDesc}</p>
              <div className="chip-list">
                {project.cardTags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="card-link">
                View project <span className="btn-arrow" aria-hidden="true">→</span>
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
