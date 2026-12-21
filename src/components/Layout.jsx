import { useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { PROFILE } from '../data/resume';

export default function Layout() {
  const menuRef = useRef(null);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const closeMenu = () => {
    if (menuRef.current && typeof menuRef.current.hidePopover === 'function') {
      try {
        menuRef.current.hidePopover();
      } catch {
        // Ignore when popover is not open
      }
    }
  };

  const navItems = [
    { label: 'Home', to: '/', isActive: location.pathname === '/' && location.hash !== '#contact' },
    { label: 'Projects', to: '/projects', isActive: location.pathname.startsWith('/projects') },
    { label: 'Resume', to: '/resume', isActive: location.pathname === '/resume' },
    { label: 'Contact', to: '/#contact', isActive: location.pathname === '/' && location.hash === '#contact' },
  ];

  return (
    <div className="site-wrapper">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="site-logo">
            <span className="site-logo-mark">{PROFILE.logo}</span>
            <span>{PROFILE.name}</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
            >
              <Menu size={16} aria-hidden="true" />
              <span>Menu</span>
            </button>

            <ul id="site-menu" ref={menuRef} className="site-menu" popover="auto">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={closeMenu}
                    className={item.isActive ? 'is-active' : undefined}
                    aria-current={item.isActive ? 'page' : undefined}
                  >
                    {item.label}
                    {item.isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="nav-underline"
                        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: 'easeOut' }}
                      />
                    )}
                  </Link>
                </li>
              ))}
              <li>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" onClick={closeMenu}>
                  GitHub
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" onClick={closeMenu}>
                  LinkedIn
                </a>
              </li>
              <li className="nav-resume-mobile">
                <a href={PROFILE.resumePdfUrl} download className="btn btn-primary" onClick={closeMenu}>
                  Resume ↓
                </a>
              </li>
            </ul>

            <motion.a
              href={PROFILE.resumePdfUrl}
              download
              className="btn btn-primary nav-resume-desktop"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              Resume ↓
            </motion.a>
          </nav>
        </div>
      </header>

      <main className="container page-shell">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span style={{ fontWeight: 700 }}>
            <span className="site-logo-mark">{PROFILE.logo}</span> {PROFILE.name}
          </span>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/resume">Resume</Link>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
