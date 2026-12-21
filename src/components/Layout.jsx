import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/resume';

export default function Layout() {
  const menuRef = useRef(null);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const closeMenu = () => {
    if (menuRef.current && typeof menuRef.current.hidePopover === 'function') {
      try {
        menuRef.current.hidePopover();
      } catch {
        // Ignore when popover is not open (wide desktop layout)
      }
    }
  };

  return (
    <div className="site-wrapper">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="site-logo">
            {PROFILE.name}
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light brown mode'}
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light brown mode'}
            >
              {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
            </button>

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
              <li>
                <NavLink to="/projects" onClick={closeMenu}>
                  Work
                </NavLink>
              </li>
              <li>
                <NavLink to="/#about" onClick={closeMenu}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/resume" onClick={closeMenu}>
                  Resume
                </NavLink>
              </li>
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
            </ul>
          </nav>
        </div>
      </header>

      <main className="container page-shell">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>{PROFILE.name}</span>
          <div className="footer-links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              github.com/Leelanjan-s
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
