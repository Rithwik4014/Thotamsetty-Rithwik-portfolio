import React from 'react';
import { Code2, Layout, Server, Database, BarChart3, Wrench } from 'lucide-react';

function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code2 size={22} aria-hidden="true" />,
      color: '#06B6D4',
      bgClass: 'rgba(6, 182, 212, 0.12)',
      skills: ['C++', 'Java', 'Python', 'JavaScript'],
    },
    {
      title: 'Frontend',
      icon: <Layout size={22} aria-hidden="true" />,
      color: '#8B5CF6',
      bgClass: 'rgba(139, 92, 246, 0.12)',
      skills: ['HTML', 'CSS', 'React.js'],
    },
    {
      title: 'Backend',
      icon: <Server size={22} aria-hidden="true" />,
      color: '#EC4899',
      bgClass: 'rgba(236, 72, 153, 0.12)',
      skills: ['Node.js', 'Express.js', 'Flask'],
    },
    {
      title: 'Databases',
      icon: <Database size={22} aria-hidden="true" />,
      color: '#10B981',
      bgClass: 'rgba(16, 185, 129, 0.12)',
      skills: ['MongoDB', 'MySQL'],
    },
    {
      title: 'Data Science & Analytics',
      icon: <BarChart3 size={22} aria-hidden="true" />,
      color: '#F59E0B',
      bgClass: 'rgba(245, 158, 11, 0.12)',
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'Power BI', 'Excel'],
    },
    {
      title: 'Tools',
      icon: <Wrench size={22} aria-hidden="true" />,
      color: '#38BDF8',
      bgClass: 'rgba(56, 189, 248, 0.12)',
      skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
    },
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">
        Technical <span className="text-gradient">Skills</span>
      </h2>
      <div className="skills-grid">
        {skillCategories.map((cat, idx) => (
          <div
            key={cat.title}
            className="skill-category glass-panel animate-fade-up"
            style={{
              animationDelay: `${idx * 0.08}s`,
              '--card-accent': cat.color,
              '--card-accent-bg': cat.bgClass,
            }}
          >
            <div className="card-watermark" aria-hidden="true">
              {React.cloneElement(cat.icon, { color: cat.color })}
            </div>

            <h3 className="skill-cat-heading">
              <span
                className="skill-cat-icon"
                style={{
                  backgroundColor: cat.bgClass,
                  color: cat.color,
                  borderColor: `${cat.color}40`,
                }}
              >
                {cat.icon}
              </span>
              {cat.title}
            </h3>

            <div className="skill-list">
              {cat.skills.map((skill) => (
                <span key={skill} className="skill-badge">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
