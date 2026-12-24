import React from 'react';
import { GraduationCap, BookOpen, Building2 } from 'lucide-react';

function Experience() {
  const education = [
    {
      degree: 'B.Tech (CSE)',
      school: 'Lovely Professional University',
      date: '2023–Present',
      score: 'CGPA: 7.18',
      icon: <GraduationCap size={24} color="white" aria-hidden="true" />,
      color: '#06B6D4',
    },
    {
      degree: 'Intermediate',
      school: 'Sri Sathya Sai Junior College',
      date: '2021–2023',
      score: '69.1%',
      icon: <BookOpen size={24} color="white" aria-hidden="true" />,
      color: '#8B5CF6',
    },
    {
      degree: 'Matriculation',
      school: 'Bhashyam EM High School',
      date: '2020–2021',
      score: '100%',
      icon: <Building2 size={24} color="white" aria-hidden="true" />,
      color: '#EC4899',
    },
  ];

  return (
    <section id="education" className="section">
      <div className="timeline-container">
        <div className="timeline-column animate-fade-up">
          <div className="timeline-header">
            <span className="timeline-eyebrow">ACADEMIC BACKGROUND</span>
            <h2 className="timeline-heading">
              <GraduationCap size={38} className="text-teal" aria-hidden="true" />
              <span>
                Education &amp; <span className="text-gradient">Degrees</span>
              </span>
            </h2>
          </div>

          <div className="timeline">
            {education.map((item) => (
              <div key={item.degree} className="timeline-item" style={{ '--card-accent': item.color }}>
                <div
                  className="timeline-icon-badge"
                  style={{ background: item.color, boxShadow: `0 0 15px ${item.color}40` }}
                  aria-hidden="true"
                >
                  {item.icon}
                </div>
                <div className="timeline-content glass-panel">
                  <div className="timeline-content-header">
                    <h4>
                      {React.cloneElement(item.icon, { size: 22, color: item.color })}
                      {item.degree}
                    </h4>
                    <span className="timeline-date-pill" style={{ borderColor: `${item.color}40` }}>
                      {item.date}
                    </span>
                  </div>
                  <p className="timeline-org">{item.school}</p>
                  <p className="timeline-score">Score: {item.score}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
