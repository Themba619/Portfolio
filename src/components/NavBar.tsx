import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { scrollToSection } from '@/lib/scroll';

const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

const NavBar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateNavigation = () => {
      setIsScrolled(window.scrollY > 12);
      const current = [...links].reverse().find(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 120;
      });
      if (current) setActiveSection(current.id);
    };

    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });
    return () => window.removeEventListener('scroll', updateNavigation);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <nav className="nav-shell" aria-label="Main navigation">
        <button className="brand" type="button" onClick={() => { closeMenu(); scrollToSection('home'); }} aria-label="Themba Biyela home">
          <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
          <span>Themba</span>
        </button>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div
          id="primary-navigation"
          className={`nav-content${menuOpen ? ' is-open' : ''}`}
        >
          <div className="nav-links">
            {links.map(({ label, id }) => (
              <button
                key={id}
                className={activeSection === id ? 'active' : ''}
                aria-current={activeSection === id ? 'location' : undefined}
                type="button"
                onClick={() => { closeMenu(); scrollToSection(id); }}
              >
                {label}
              </button>
            ))}
          </div>
          <a
            className="nav-github"
            href="https://github.com/Themba619"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={17} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
