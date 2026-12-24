import React from 'react';
import { User, Code, Database, Target, MapPin, GraduationCap, Film, BookOpen, Headphones } from 'lucide-react';

function About() {
  const cards = [
    {
      icon: <User size={28} aria-hidden="true" />,
      title: 'Who I Am',
      desc: 'B.Tech Computer Science and Engineering student at Lovely Professional University.',
      color: '#06B6D4',
      bgClass: 'rgba(6, 182, 212, 0.1)',
    },
    {
      icon: <Code size={28} aria-hidden="true" />,
      title: 'What I Build',
      desc: 'Full-stack web applications using MERN, Python, Flask, REST APIs, and modern frontend tooling.',
      color: '#8B5CF6',
      bgClass: 'rgba(139, 92, 246, 0.1)',
    },
    {
      icon: <Database size={28} aria-hidden="true" />,
      title: 'Data & ML',
      desc: 'Practical data pipelines, predictive modeling, and interactive dashboards with Python, Scikit-learn, and Power BI.',
      color: '#EC4899',
      bgClass: 'rgba(236, 72, 153, 0.1)',
    },
    {
      icon: <Target size={28} aria-hidden="true" />,
      title: 'My Focus',
      desc: 'Creating reliable, maintainable software that solves real-world problems through code and data.',
      color: '#F59E0B',
      bgClass: 'rgba(245, 158, 11, 0.1)',
    },
  ];

  return (
    <section id="about" className="section">
      <h2 className="section-title">
        About <span className="text-gradient">Me</span>
      </h2>

      {/* Professional Summary Card */}
      <div className="glass-panel about-summary animate-fade-up">
        <div className="about-summary-header">
          <div>
            <h3 className="about-summary-name">Thotamsetty Rithwik</h3>
            <p className="about-summary-role">
              B.Tech Computer Science and Engineering Student &middot; Lovely Professional University
            </p>
          </div>
          <span className="about-summary-badge">CSE &middot; LPU</span>
        </div>
        <p className="about-summary-text">
          Computer Science and Engineering student passionate about software development, data analytics and machine learning. Interested in building practical applications that solve real-world problems through technology, data and intelligent systems.
        </p>
      </div>

      <div className="about-grid" style={{ marginBottom: '3.5rem' }}>
        {cards.map((card, idx) => (
          <div
            key={card.title}
            className="about-card glass-panel animate-fade-up"
            style={{
              animationDelay: `${idx * 0.1}s`,
              '--card-accent': card.color,
            }}
          >
            <div className="card-watermark" aria-hidden="true">
              {React.cloneElement(card.icon, { color: card.color })}
            </div>

            <div
              className="about-card-icon"
              style={{
                backgroundColor: card.bgClass,
                color: card.color,
                borderColor: `${card.color}40`,
              }}
            >
              {card.icon}
            </div>
            <h3 className="card-title">{card.title}</h3>
            <p className="card-desc">{card.desc}</p>
          </div>
        ))}
      </div>

      <div className="profile-details-row animate-fade-up" style={{ animationDelay: '0.2s' }}>
        {/* Quick Facts */}
        <div className="glass-panel detail-panel" style={{ '--card-accent': 'var(--accent-2)' }}>
          <h3 className="detail-panel-title">
            Quick <span className="text-gradient">Facts</span>
          </h3>
          <div className="detail-list">
            <div className="detail-fact">
              <div className="detail-icon-box" style={{ background: 'rgba(6, 182, 212, 0.1)', borderColor: 'rgba(6, 182, 212, 0.3)' }}>
                <MapPin size={22} color="var(--accent-2)" aria-hidden="true" />
              </div>
              <div>
                <span className="detail-label">Location</span>
                <h4 className="detail-value">Phagwara, Punjab</h4>
              </div>
            </div>
            <div className="detail-fact">
              <div className="detail-icon-box" style={{ background: 'rgba(139, 92, 246, 0.1)', borderColor: 'rgba(139, 92, 246, 0.3)' }}>
                <GraduationCap size={22} color="var(--accent-1)" aria-hidden="true" />
              </div>
              <div>
                <span className="detail-label">University</span>
                <h4 className="detail-value">Lovely Professional University</h4>
              </div>
            </div>
            <div className="detail-fact">
              <div className="detail-icon-box" style={{ background: 'rgba(236, 72, 153, 0.1)', borderColor: 'rgba(236, 72, 153, 0.3)' }}>
                <Code size={22} color="var(--accent-3)" aria-hidden="true" />
              </div>
              <div>
                <span className="detail-label">Degree</span>
                <h4 className="detail-value">B.Tech Computer Science and Engineering</h4>
              </div>
            </div>
          </div>
        </div>

        {/* When I'm Not Coding */}
        <div className="glass-panel detail-panel" style={{ '--card-accent': 'var(--accent-3)' }}>
          <h3 className="detail-panel-title">
            When I&apos;m Not <span className="text-gradient">Coding</span>
          </h3>
          <div className="hobby-list">
            <div className="hobby-item" style={{ '--hobby-color': 'var(--accent-1)', '--hobby-bg': 'rgba(139, 92, 246, 0.1)' }}>
              <Film size={22} color="var(--accent-1)" aria-hidden="true" />
              <h4>Watching Movies</h4>
            </div>
            <div className="hobby-item" style={{ '--hobby-color': 'var(--accent-2)', '--hobby-bg': 'rgba(6, 182, 212, 0.1)' }}>
              <BookOpen size={22} color="var(--accent-2)" aria-hidden="true" />
              <h4>Reading Books</h4>
            </div>
            <div className="hobby-item" style={{ '--hobby-color': 'var(--accent-3)', '--hobby-bg': 'rgba(236, 72, 153, 0.1)' }}>
              <Headphones size={22} color="var(--accent-3)" aria-hidden="true" />
              <h4>Listening Music</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
