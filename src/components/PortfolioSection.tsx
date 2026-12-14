import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { featuredProjects } from '@/data/projects';
import SiyaphiTeaser from '@/components/SiyaphiTeaser';

const PortfolioSection = () => (
  <section id="projects" className="section projects-section">
    <div className="page-container">
      <div className="section-heading">
        <p className="eyebrow">Selected work</p>
        <h2>Featured <span>Projects</span></h2>
        <p>Practical ideas, data and digital experiences built to solve real problems.</p>
      </div>

      <div className="projects-grid">
        {featuredProjects.map((project, index) => (
          <article className="project-card" key={project.id}>
            <div className="project-visual">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} website preview`}
                  loading="lazy"
                />
              ) : (
                <SiyaphiTeaser />
              )}
              {project.url && (
                <a
                  className="project-external"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} website`}
                >
                  <ExternalLink size={17} aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="project-content">
              <p className="project-index">0{index + 1} / FEATURED</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-tags" aria-label={`${project.title} features`}>
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              {project.url ? (
                <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
                  Visit Website <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <span className="project-status"><span className="status-dot" /> In development</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default PortfolioSection;
