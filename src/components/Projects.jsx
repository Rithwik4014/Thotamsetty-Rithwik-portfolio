import React from 'react';
import {
  ExternalLink,
  Github,
  Cloud,
  ShieldCheck,
  Activity,
  GitBranch,
  ShoppingBag,
  Database,
  Cpu,
  TrendingUp,
  Ticket,
  QrCode,
  Calendar,
  MapPin,
  Stethoscope,
  Zap,
  Film,
  Users,
  Calculator,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

function ProjectVisual({ type, color }) {
  const visualStyle = { '--visual-accent': color };

  switch (type) {
    case 'clouddesk':
      return (
        <div className="project-visual project-visual--featured" style={visualStyle} aria-hidden="true">
          <div className="visual-grid-bg" />
          <div className="visual-mock visual-mock--ops">
            <div className="visual-topbar">
              <span className="visual-dots">
                <i /><i /><i />
              </span>
              <span className="visual-pill">CloudDesk Ops</span>
            </div>
            <div className="visual-ops-modules">
              <div className="visual-chip-card">
                <ShieldCheck size={16} color={color} />
                <span>JWT &amp; RBAC</span>
              </div>
              <div className="visual-chip-card">
                <Activity size={16} color={color} />
                <span>Incidents</span>
              </div>
              <div className="visual-chip-card">
                <Users size={16} color={color} />
                <span>Teams</span>
              </div>
              <div className="visual-chip-card">
                <GitBranch size={16} color={color} />
                <span>Concurrency</span>
              </div>
            </div>
            <div className="visual-flow-bar">
              <span>Auth</span>
              <i className="visual-flow-line" />
              <span>Triage</span>
              <i className="visual-flow-line" />
              <span>Track</span>
              <i className="visual-flow-line" />
              <span>Resolve</span>
            </div>
          </div>
          <div className="visual-badge-icon">
            <Cloud size={26} color={color} />
          </div>
        </div>
      );

    case 'retailiq':
      return (
        <div className="project-visual project-visual--featured" style={visualStyle} aria-hidden="true">
          <div className="visual-grid-bg" />
          <div className="visual-mock visual-mock--ml">
            <div className="visual-topbar">
              <span className="visual-dots">
                <i /><i /><i />
              </span>
              <span className="visual-pill">RetailIQ Engine</span>
            </div>
            <div className="visual-pipeline">
              <div className="visual-step">
                <Database size={16} color={color} />
                <span>Schema</span>
              </div>
              <span className="visual-arrow">&rarr;</span>
              <div className="visual-step">
                <Cpu size={16} color={color} />
                <span>K-Means</span>
              </div>
              <span className="visual-arrow">&rarr;</span>
              <div className="visual-step">
                <TrendingUp size={16} color={color} />
                <span>Forecast</span>
              </div>
            </div>
            <div className="visual-bars" role="presentation">
              <span style={{ height: '38%' }} />
              <span style={{ height: '62%' }} />
              <span style={{ height: '48%' }} />
              <span style={{ height: '78%' }} />
              <span style={{ height: '66%' }} />
              <span style={{ height: '90%' }} />
              <span style={{ height: '74%' }} />
            </div>
          </div>
          <div className="visual-badge-icon">
            <ShoppingBag size={26} color={color} />
          </div>
        </div>
      );

    case 'eventsphere':
      return (
        <div className="project-visual project-visual--featured" style={visualStyle} aria-hidden="true">
          <div className="visual-grid-bg" />
          <div className="visual-mock visual-mock--ticket">
            <div className="visual-ticket-left">
              <span className="visual-pill">EventSphere Pass</span>
              <div className="visual-ticket-meta">
                <span><Calendar size={13} color={color} /> Discovery</span>
                <span><MapPin size={13} color={color} /> Booking</span>
                <span><ShieldCheck size={13} color={color} /> Verified</span>
              </div>
            </div>
            <div className="visual-ticket-divider" />
            <div className="visual-ticket-qr">
              <QrCode size={48} color={color} strokeWidth={1.6} />
              <span>QR Pass</span>
            </div>
          </div>
          <div className="visual-badge-icon">
            <Ticket size={26} color={color} />
          </div>
        </div>
      );

    default: {
      const iconMap = {
        hospital: <Stethoscope size={36} color={color} aria-hidden="true" />,
        ev: <Zap size={36} color={color} aria-hidden="true" />,
        movie: <Film size={36} color={color} aria-hidden="true" />,
        hr: <Users size={36} color={color} aria-hidden="true" />,
        finance: <Calculator size={36} color={color} aria-hidden="true" />,
      };
      const labelMap = {
        hospital: 'Predictive ML',
        ev: 'Power BI & DAX',
        movie: 'NLP & Streamlit',
        hr: 'Power BI & Excel',
        finance: 'React & JS',
      };
      return (
        <div className="project-visual project-visual--compact" style={visualStyle} aria-hidden="true">
          <div className="visual-grid-bg" />
          <div className="visual-compact-center">
            <div className="visual-compact-icon">{iconMap[type]}</div>
            <span className="visual-pill">{labelMap[type]}</span>
          </div>
        </div>
      );
    }
  }
}

const featuredProjects = [
  {
    title: 'CloudDesk',
    subtitle: 'Cloud Operations Management Platform',
    category: 'Full-Stack MERN',
    visualType: 'clouddesk',
    color: '#06B6D4',
    github: 'https://github.com/Rithwik4014/CloudDesk',
    desc: 'A full-stack MERN incident management platform featuring secure authentication, operational dashboards, incident lifecycle management, team management, role-based permissions and optimistic concurrency control.',
    highlights: [
      'Secure JWT authentication',
      'Admin and team-member permissions',
      'Incident CRUD operations',
      'Dashboard analytics',
      'Search, filtering and pagination',
      'Optimistic concurrency control',
      'Accessibility and automated testing',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT Authentication', 'RBAC'],
  },
  {
    title: 'RetailIQ',
    subtitle: 'AI-Powered Smart Retail Intelligence',
    category: 'AI & Data Engineering',
    visualType: 'retailiq',
    color: '#8B5CF6',
    github: 'https://github.com/Rithwik4014/RetailIQ',
    desc: 'An intelligent retail management platform combining data engineering, inventory management, predictive analytics and machine learning.',
    highlights: [
      'Data preprocessing pipeline',
      'MongoDB schema validation and indexing',
      'Atomic inventory updates',
      'Inventory audit ledger',
      'Customer segmentation using K-Means',
      'Sales forecasting using Random Forest',
      'Product demand forecasting',
    ],
    tags: ['Python', 'Flask', 'MongoDB', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning'],
  },
  {
    title: 'EventSphere',
    subtitle: 'Event Discovery and Booking Platform',
    category: 'Full-Stack Web App',
    visualType: 'eventsphere',
    color: '#EC4899',
    github: 'https://github.com/Rithwik4014/EventSphere',
    demo: 'https://eventsphere-fsrr.onrender.com',
    desc: 'A full-stack event discovery and booking application supporting event exploration, ticket reservations, QR-based ticket verification and administrative management.',
    highlights: [
      'Event discovery and filtering',
      'Transactional ticket booking',
      'QR ticket generation',
      'Booking management',
      'Admin dashboard',
      'MongoDB Atlas integration',
    ],
    tags: ['Python', 'Flask', 'MongoDB Atlas', 'JavaScript', 'Bootstrap', 'Chart.js'],
  },
];

const moreProjects = [
  {
    title: 'Hospital No-Show Prediction',
    category: 'Machine Learning',
    visualType: 'hospital',
    color: '#10B981',
    github: 'https://github.com/Rithwik4014/Hospital-No-Show-Prediction',
    desc: 'A machine learning project that analyses hospital appointment data to identify patterns associated with missed medical appointments.',
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Flask', 'Streamlit'],
  },
  {
    title: 'EV Sales Power BI Dashboard',
    category: 'Business Intelligence',
    visualType: 'ev',
    color: '#F59E0B',
    github: 'https://github.com/Rithwik4014/ev-sales-dashboard-power-bi',
    desc: 'An interactive Power BI dashboard exploring electric vehicle sales across states with DAX measures and visual analytics.',
    tags: ['Power BI', 'DAX', 'Data Analytics', 'Data Visualization'],
  },
  {
    title: 'AI-Based Movie Recommendation System',
    category: 'NLP & Machine Learning',
    visualType: 'movie',
    color: '#A78BFA',
    github: 'https://github.com/Rithwik4014/AI-Movie-Recommendation-System',
    desc: 'A content-based movie recommendation system applying NLP techniques and similarity matching inside an interactive Streamlit interface.',
    tags: ['Python', 'Pandas', 'NLP', 'Scikit-learn', 'Streamlit'],
  },
  {
    title: 'HR Employee Dashboard',
    category: 'Data Analytics',
    visualType: 'hr',
    color: '#38BDF8',
    github: 'https://github.com/Rithwik4014/HR-employee-dashboard',
    desc: 'An HR analytics dashboard built with Power BI and Excel to visualize employee demographics, workforce trends, and attrition patterns.',
    tags: ['Power BI', 'Excel', 'Data Analytics'],
  },
  {
    title: 'Emergency Fund Calculator',
    category: 'Frontend Web App',
    visualType: 'finance',
    color: '#14B8A6',
    github: 'https://github.com/Rithwik4014/Emergency-Fund-Caluclator',
    desc: 'An interactive web application helping users estimate and plan personal emergency fund targets based on monthly expenses.',
    tags: ['React', 'CSS', 'JavaScript'],
  },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">
        Featured <span className="text-gradient">Projects</span>
      </h2>

      {/* Featured Projects */}
      <div className="featured-projects-grid">
        {featuredProjects.map((project, idx) => (
          <article
            key={project.title}
            className="project-card project-card--featured glass-panel animate-fade-up"
            style={{
              animationDelay: `${idx * 0.1}s`,
              '--card-accent': project.color,
            }}
          >
            <ProjectVisual type={project.visualType} color={project.color} />

            <div className="project-content">
              <div className="project-meta-row">
                <span className="project-featured-badge">
                  <Sparkles size={12} aria-hidden="true" /> Featured
                </span>
                <span className="project-category">{project.category}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-subtitle-text">{project.subtitle}</p>
              <p className="project-desc">{project.desc}</p>

              <ul className="project-highlights" aria-label={`${project.title} key highlights`}>
                {project.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={14} color={project.color} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn project-btn--github"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn--demo"
                    aria-label={`Open ${project.title} live demo`}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Additional Projects */}
      <h3 className="projects-subheading animate-fade-up">
        More <span className="text-gradient">Projects</span>
      </h3>

      <div className="projects-grid">
        {moreProjects.map((project, idx) => (
          <article
            key={project.title}
            className="project-card glass-panel animate-fade-up"
            style={{
              animationDelay: `${idx * 0.08}s`,
              '--card-accent': project.color,
            }}
          >
            <ProjectVisual type={project.visualType} color={project.color} />

            <div className="project-content">
              <div className="project-meta-row">
                <span className="project-category">{project.category}</span>
              </div>

              <h3 className="project-title project-title--compact">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn project-btn--github"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn--demo"
                    aria-label={`Open ${project.title} live demo`}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
