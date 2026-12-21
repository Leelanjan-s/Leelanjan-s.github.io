import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  NON_ANTHROPIC_CERTIFICATIONS,
  PROFILE,
  RESUME_PROJECTS,
  SKILLS,
  VOLUNTEERING,
} from '../data/resume';

export default function ResumePage() {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.7'],
  });

  useEffect(() => {
    document.title = `Resume — ${PROFILE.name}`;
  }, []);

  return (
    <article>
      <div className="accent-bar" />
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '1.25rem',
          marginBottom: '2rem',
        }}
      >
        <div>
          <h1 className="page-title" style={{ marginBottom: '0.35rem' }}>
            {PROFILE.name}
          </h1>
          <p style={{ margin: 0, fontWeight: 700, color: 'var(--primary)' }}>{PROFILE.role}</p>
          <p className="muted-text" style={{ marginTop: '0.45rem', fontSize: '0.9rem' }}>
            {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
          </p>
        </div>

        <motion.a
          href={PROFILE.resumePdfUrl}
          download
          className="btn btn-primary"
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        >
          Download PDF ↓
        </motion.a>
      </div>

      <div className="warm-card detail-card" style={{ marginTop: 0, marginBottom: '2rem' }}>
        <h2 className="sub-heading">Summary</h2>
        <p className="muted-text">{PROFILE.summary}</p>
      </div>

      <div className="resume-grid">
        <div>
          <h2 className="sub-heading" style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
            Experience
          </h2>
          <div className="timeline-wrap" ref={timelineRef}>
            <div className="timeline-track" aria-hidden="true">
              <motion.div
                className="timeline-fill"
                style={shouldReduceMotion ? undefined : { scaleY: scrollYProgress }}
              />
            </div>

            {EXPERIENCE.map((item) => (
              <section key={`${item.period}-${item.title}`} className="warm-card exp-card">
                <div className="exp-date">{item.period}</div>
                <h3 className="exp-title">{item.title}</h3>
                <p className="muted-text" style={{ fontSize: '0.9rem' }}>
                  {item.summary}
                </p>
                {item.achievements && item.achievements.length > 0 && (
                  <ul className="exp-bullets">
                    {item.achievements.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <h2 className="sub-heading" style={{ fontSize: '1.35rem', margin: '2rem 0 1rem' }}>
            Projects
          </h2>
          {RESUME_PROJECTS.map((proj) => (
            <section key={proj.title} className="warm-card detail-card" style={{ marginTop: 0, marginBottom: '1rem' }}>
              <h3 className="exp-title">{proj.title}</h3>
              <p style={{ margin: '0 0 0.45rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>
                {proj.stack}
              </p>
              <ul className="exp-bullets" style={{ marginTop: 0 }}>
                {proj.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div>
          <section className="warm-card detail-card" style={{ marginTop: 0 }}>
            <h2 className="sub-heading" style={{ fontSize: '1.25rem' }}>
              Skills
            </h2>
            {SKILLS.map((group) => (
              <div key={group.category} style={{ marginBottom: '1.15rem' }}>
                <h3 style={{ margin: '0 0 0.45rem', fontSize: '0.95rem', fontWeight: 800 }}>
                  {group.category}
                </h3>
                <div className="chip-list">
                  {group.items.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="warm-card detail-card">
            <h2 className="sub-heading">Education</h2>
            <p style={{ margin: '0 0 0.2rem', fontWeight: 700 }}>{EDUCATION.degree}</p>
            <p className="muted-text" style={{ fontSize: '0.9rem' }}>
              {EDUCATION.school}
            </p>
          </section>

          <section className="warm-card detail-card">
            <h2 className="sub-heading">Certifications, Anthropic 2026</h2>
            <ul className="exp-bullets" style={{ marginTop: 0 }}>
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title}>
                  <strong>{cert.title}</strong> ({cert.issuer})
                </li>
              ))}
            </ul>

            <h3 style={{ margin: '1rem 0 0.4rem', fontSize: '0.95rem', fontWeight: 800 }}>
              Additional certifications
            </h3>
            <ul className="exp-bullets" style={{ marginTop: 0 }}>
              {NON_ANTHROPIC_CERTIFICATIONS.map((cert) => (
                <li key={cert.title}>
                  <strong>{cert.title}</strong> ({cert.issuer})
                </li>
              ))}
            </ul>
          </section>

          <section className="warm-card detail-card">
            <h2 className="sub-heading">Volunteering</h2>
            <p style={{ margin: '0 0 0.2rem', fontWeight: 700 }}>{VOLUNTEERING.organization}</p>
            <p className="muted-text" style={{ fontSize: '0.9rem' }}>
              {VOLUNTEERING.description}
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
