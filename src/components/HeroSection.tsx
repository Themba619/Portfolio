import { ArrowDown, ArrowUpRight, Code2, GraduationCap, MapPin, Target } from 'lucide-react';
import { publicAsset } from '@/lib/publicAsset';
import { scrollToSection } from '@/lib/scroll';

const technologies = ['C# / .NET', 'ASP.NET Core', 'REST APIs', 'SQL / MariaDB', 'Systems Design'];

const HeroSection = () => (
  <section id="home" className="hero-section">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-glow hero-glow-left" aria-hidden="true" />
    <div className="hero-glow hero-glow-right" aria-hidden="true" />
    <div className="hero-cityline" aria-hidden="true">
      <i /><i /><i /><i /><i /><i /><i /><i /><i />
    </div>

    <div className="hero-inner page-container">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> Hello, I’m</p>
        <h1>THEMBA BIYELA<span className="cursor-mark">|</span></h1>
        <p className="hero-role">Backend developer <span>|</span> .NET <span>|</span> Data <span>|</span> Systems</p>
        <p className="hero-description">
          I am an Information Systems graduate with a strong interest in backend development,
          data-driven applications and practical software solutions. My current focus is C#,
          ASP.NET Core, REST APIs and database integration.
        </p>
        <div className="hero-actions">
          <button
            className="button button-primary"
            type="button"
            onClick={() => scrollToSection('projects')}
          >
            <Code2 size={18} aria-hidden="true" /> View Projects
          </button>
          <a
            className="button button-secondary"
            href="https://github.com/Themba619"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore GitHub <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-facts">
          <span><MapPin size={16} aria-hidden="true" /> Johannesburg, South Africa</span>
          <span><GraduationCap size={17} aria-hidden="true" /> Information Systems Honours</span>
          <span><Target size={16} aria-hidden="true" /> Backend · APIs · Data</span>
        </div>
      </div>

      <div className="profile-stage">
        <div className="profile-hud" aria-hidden="true">
          <span className="hud-ring hud-ring-one" />
          <span className="hud-ring hud-ring-two" />
          <span className="hud-ring hud-ring-three" />
          <span className="hud-crosshair hud-crosshair-top" />
          <span className="hud-crosshair hud-crosshair-bottom" />
        </div>
        <div className="portrait-frame">
          <img
            src={publicAsset('images/Profile.jpeg')}
            alt="Portrait of Themba Biyela"
            loading="eager"
          />
        </div>
        <ul className="technology-labels" aria-label="Current development interests">
          {technologies.map((technology, index) => (
            <li key={technology} style={{ animationDelay: `${index * 100}ms` }}>
              <span className="tech-label-dot" aria-hidden="true" /> {technology}
            </li>
          ))}
        </ul>
        <span className="portrait-caption">SYSTEMS / DATA / SOFTWARE</span>
      </div>
    </div>

    <button
      className="scroll-cue"
      type="button"
      aria-label="Scroll to featured projects"
      onClick={() => scrollToSection('projects')}
    >
      <ArrowDown size={16} aria-hidden="true" />
    </button>
  </section>
);

export default HeroSection;
