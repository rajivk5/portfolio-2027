import React from 'react';
import './MyEducation.css';

const educationData = [
  {
    degree: 'MCA',
    program: 'Master of Computer Applications',
    institution: "Lingaya's Vidyapeeth, Faridabad",
    years: '2023 - 2025',
    cgpa: '8.69 / 10',
    focus: 'Software engineering, databases, and web development.',
  },
  {
    degree: 'BCA',
    program: 'Bachelor of Computer Applications',
    institution: "Lingaya's Vidyapeeth, Faridabad",
    years: '2019 - 2022',
    cgpa: '8.29 / 10',
    focus: 'Programming, algorithms, and data structures.',
  },
];

const MyEducation = () => (
  <section id="education" className="education-section" aria-labelledby="education-title">
    <div className="education-section-inner">
      <header className="education-heading-group">
        <h2 id="education-title" className="education-section-title">
          My <span className="education-title-accent">Education</span>
        </h2>
        <p className="education-section-intro">
          My academic journey that built a strong foundation in computer applications and software development.
        </p>
      </header>

      <div className="education-grid">
        {educationData.map(({ degree, program, institution, years, cgpa, focus }) => (
          <article
            key={degree}
            className="education-card"
            aria-labelledby={`education-${degree.toLowerCase()}-title`}
          >
            <div className="education-card-content">
              <header className="education-card-header">
                <div className="education-degree-copy">
                  <div className="education-degree-row">
                    <h3 id={`education-${degree.toLowerCase()}-title`} className="education-degree">
                      {degree}
                    </h3>
                    <span className="education-years">{years}</span>
                  </div>
                  <p className="education-program">{program}</p>
                </div>
              </header>

              <p className="education-institution">{institution}</p>

              <div className="education-divider" aria-hidden="true" />

              <div className="education-score-row">
                <span className="education-score-label">CGPA</span>
                <strong className="education-score">{cgpa}</strong>
              </div>

              <div className="education-divider" aria-hidden="true" />

              <div className="education-focus">
                <div>
                  <h4>Focus Areas</h4>
                  <p>{focus}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default MyEducation;
