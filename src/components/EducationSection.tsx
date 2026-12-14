import { GraduationCap } from 'lucide-react';

const EducationSection = () => (
  <section id="education" className="section education-section">
    <div className="page-container">
      <div className="section-heading">
        <p className="eyebrow">Learning journey</p>
        <h2>Education & <span>Research</span></h2>
      </div>
      <div className="education-list">
        <article className="education-card">
          <span className="education-icon"><GraduationCap size={22} aria-hidden="true" /></span>
          <div>
            <p className="education-period">2026</p>
            <h3>Information Systems Honours</h3>
            <p>University of Johannesburg <span>·</span> NQF Level 8</p>
            <div className="research-note">
              <span>Research project</span>
              <p>Sentiment Analysis of the Digital Transformation Plan in South African Esports.</p>
            </div>
          </div>
          <span className="education-current">Academic record</span>
        </article>
        <article className="education-card education-previous">
          <span className="education-icon"><GraduationCap size={22} aria-hidden="true" /></span>
          <div>
            <p className="education-period">Previous qualification</p>
            <h3>Diploma in Business Information Technology</h3>
            <p>University of Johannesburg</p>
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default EducationSection;
