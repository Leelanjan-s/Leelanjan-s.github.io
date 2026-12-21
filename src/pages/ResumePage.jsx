import { useEffect } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  OTHER_CERTIFICATIONS,
  PROFILE,
  RESUME_WORK,
  SKILLS,
  VOLUNTEERING,
} from '../data/resume';

export default function ResumePage() {
  useEffect(() => {
    document.title = 'Resume — Leelanjan S';
  }, []);

  return (
    <article>
      <header className="resume-header">
        <div>
          <h1 className="display-title page-title">{PROFILE.name}</h1>
          <p className="resume-role">{PROFILE.role}</p>
          <p className="muted-lead" style={{ maxWidth: '34rem' }}>
            {PROFILE.summary}
          </p>
        </div>

        <div className="resume-meta">
          <div className="muted-lead" style={{ fontSize: '0.875rem' }}>
            <div>{PROFILE.location}</div>
            <div>{PROFILE.email}</div>
          </div>
          <a href={PROFILE.resumePdfUrl} download className="btn btn-primary">
            Download PDF
          </a>
        </div>
      </header>

      <div className="detail-sections">
        <section className="detail-row">
          <h2 className="section-heading">Experience</h2>
          <div className="timeline">
            {EXPERIENCE.map((item) => (
              <div key={`${item.period}-${item.title}`} className="timeline-item">
                <div className="timeline-date">{item.period}</div>
                <div>
                  <div className="timeline-title">{item.title}</div>
                  <div className="timeline-desc">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="detail-row">
          <h2 className="section-heading">Skills</h2>
          <div className="skills-grid">
            {SKILLS.map((group) => (
              <div key={group.category} className="skill-group">
                <div className="skill-group-label">{group.category}</div>
                <div className="chip-list">
                  {group.items.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="detail-row">
          <h2 className="section-heading">Work</h2>
          <div>
            <div className="work-featured">
              <h3 className="work-card-title">{RESUME_WORK.featured.title}</h3>
              <p className="work-card-desc">{RESUME_WORK.featured.description}</p>
            </div>

            <div className="work-two-col">
              {RESUME_WORK.items.map((item) => (
                <div key={item.title} className="work-card">
                  <h3 className="work-card-title">{item.title}</h3>
                  <p className="work-card-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="detail-row">
          <h2 className="section-heading">Certifications</h2>
          <div>
            <div className="work-two-col">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="work-card">
                  <h3 className="work-card-title">{cert.title}</h3>
                  <p className="work-card-desc">{cert.issuer}</p>
                </div>
              ))}
            </div>
            <p className="muted-lead" style={{ fontSize: '0.85rem', marginTop: '1.25rem' }}>
              {OTHER_CERTIFICATIONS}
            </p>
          </div>
        </section>

        <section className="detail-row">
          <h2 className="section-heading">Education</h2>
          <div>
            <h3 className="work-card-title">{EDUCATION.degree}</h3>
            <p className="work-card-desc">{EDUCATION.school}</p>
          </div>
        </section>

        <section className="detail-row">
          <h2 className="section-heading">Volunteering</h2>
          <div>
            <h3 className="work-card-title">{VOLUNTEERING.organization}</h3>
            <p className="work-card-desc">{VOLUNTEERING.description}</p>
          </div>
        </section>
      </div>
    </article>
  );
}
