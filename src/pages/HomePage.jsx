import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import { EXPERIENCE, HOME_SKILLS, PROFILE } from '../data/resume';

const HEADLINE_WORDS = [
  { text: 'Engineering', accent: false },
  { text: 'ideas', accent: false },
  { text: 'into', accent: false },
  { text: 'real', accent: true },
  { text: 'solutions.', accent: true },
];

export default function HomePage() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  useEffect(() => {
    document.title = `${PROFILE.name} — ${PROFILE.badge}`;
  }, []);

  useEffect(() => {
    if (location.hash === '#about' || location.hash === '#contact') {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
      }
    }
  }, [location.hash, shouldReduceMotion]);

  const handleStageMouseMove = (event) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <>
      <section className="hero-grid">
        <div>
          <motion.div
            className="hero-badge"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>{PROFILE.badge}</span>
          </motion.div>

          <h1 className="hero-title" aria-label="Engineering ideas into real solutions.">
            {HEADLINE_WORDS.map((word, index) => (
              <motion.span
                key={`${word.text}-${index}`}
                className={word.accent ? 'hero-title-accent' : undefined}
                style={{ display: 'inline-block', marginRight: '0.28em' }}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : 0.06 * index,
                  ease: 'easeOut',
                }}
              >
                {word.text}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="hero-intro"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.32, ease: 'easeOut' }}
          >
            {PROFILE.heroIntro}
          </motion.p>

          <motion.div
            className="btn-row"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.42, ease: 'easeOut' }}
          >
            <motion.div whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}>
              <Link to="/projects" className="btn btn-primary">
                Explore my work <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </motion.div>
            <motion.div whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}>
              <a href="#about" className="btn btn-outline">
                About me
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div
          className="hero-stage"
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
        >
          <motion.div
            className="hero-frame"
            style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <img
              src="/screenshots/tutorloom/web-admin-dashboard.png"
              alt="TutorLoom organization admin dashboard preview"
            />
          </motion.div>
        </div>
      </section>

      <motion.section
        className="section-block"
        aria-label="Projects I've worked on"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <div className="accent-bar" />
        <h2 className="section-title">Projects I’ve worked on</h2>

        <div className="projects-grid-four">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : index * 0.07, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <Link to={`/projects/${project.slug}`} className="project-card">
                <div className="project-thumb">
                  <img src={project.thumbnail} alt={project.thumbnailAlt} loading="lazy" />
                </div>
                <h3 className="project-card-title">{project.title}</h3>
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
      </motion.section>

      <motion.section
        className="bottom-three-col"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <div>
          <div className="accent-bar" />
          <h2 className="sub-heading">My skills</h2>
          <div className="chip-list">
            {HOME_SKILLS.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div id="about">
          <div className="accent-bar" />
          <h2 className="sub-heading">About me</h2>
          <p className="muted-text">{PROFILE.aboutShort}</p>
          <p className="muted-text" style={{ marginTop: '0.65rem', fontSize: '0.875rem' }}>
            {EXPERIENCE[0].title} ({EXPERIENCE[0].period})
          </p>
        </div>

        <div id="contact">
          <div className="accent-bar" />
          <h2 className="sub-heading">Get in touch</h2>
          <p className="muted-text">{PROFILE.email}</p>
          <div className="btn-row" style={{ marginTop: '1rem' }}>
            <motion.div whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}>
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                Contact me <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
