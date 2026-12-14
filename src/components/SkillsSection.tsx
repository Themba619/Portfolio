import { Braces, Code2, Database, Wrench } from 'lucide-react';

const skillGroups = [
  {
    title: 'Current development focus',
    icon: Code2,
    skills: ['C#', '.NET', 'ASP.NET Core', 'REST APIs', 'Dependency Injection', 'Middleware', 'Object-Oriented Programming'],
  },
  {
    title: 'Web development',
    icon: Braces,
    skills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Databases & data',
    icon: Database,
    skills: ['SQL', 'MariaDB', 'Python', 'Data Analysis'],
  },
  {
    title: 'Development tools',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'Docker'],
  },
];

const SkillsSection = () => (
  <section id="skills" className="section skills-section">
    <div className="page-container">
      <div className="section-heading">
        <p className="eyebrow">Tools of the trade</p>
        <h2>Skills & <span>Technologies</span></h2>
        <p>A growing toolkit for building maintainable software and data-driven applications.</p>
      </div>
      <div className="skills-grid">
        {skillGroups.map(({ title, icon: Icon, skills }) => (
          <article className="skill-card" key={title}>
            <div className="skill-card-heading">
              <span className="skill-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3>
            </div>
            <ul className="skill-list">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
