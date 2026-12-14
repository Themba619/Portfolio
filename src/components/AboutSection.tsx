import { Terminal } from 'lucide-react';
import { scrollToSection } from '@/lib/scroll';

const AboutSection = () => (
  <section id="about" className="section about-section">
    <div className="page-container about-layout">
      <div className="about-copy">
        <p className="eyebrow">A little about me</p>
        <h2>Building useful things, <span>one system at a time.</span></h2>
        <p>
          I am an Information Systems graduate from the University of Johannesburg with an
          interest in backend software development, data-driven systems and solving real-world
          problems through technology. Through academic research and practical software projects,
          I have worked with web technologies, APIs, databases and software development workflows.
          I am currently expanding my expertise in C# and the .NET ecosystem.
        </p>
        <button
          className="text-link"
          type="button"
          onClick={() => scrollToSection('contact')}
        >
          Let’s connect <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="terminal-card" aria-label="Developer details">
        <div className="terminal-top">
          <Terminal size={17} aria-hidden="true" />
          <span>profile.config</span>
          <div className="terminal-lights" aria-hidden="true"><i /><i /><i /></div>
        </div>
        <div className="terminal-body">
          <p><span>&gt;</span> developer: <b>Themba Biyela</b></p>
          <p><span>&gt;</span> location: <b>Johannesburg, South Africa</b></p>
          <p><span>&gt;</span> focus: <b>Backend Development</b></p>
          <p><span>&gt;</span> learning: <b>C# / ASP.NET Core</b></p>
          <p><span>&gt;</span> status: <b className="terminal-status">Building...</b></p>
          <span className="terminal-cursor" aria-hidden="true">_</span>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
