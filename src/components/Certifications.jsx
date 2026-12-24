import React from 'react';
import { Award, BookOpen, Cloud, Monitor, Shield, Globe, Bookmark } from 'lucide-react';

function Certifications() {
  const training = [
    {
      title: 'Basics of Data Structures and algorithms',
      date: "Jul '25",
      desc: 'Completed a summer training program in Data Structures and Algorithms, focusing on structured problem-solving, complexity analysis, and hands-on implementation of essential algorithms and data structures in C++. Gained exposure to real-world coding challenges and performance optimization.',
      tech: ['Arrays', 'Linked Lists', 'Stacks', 'Queues', 'Recursion', 'Sorting & Searching'],
      link: 'https://drive.google.com/file/d/1I1442AIEVTNX6ya8C0wZNJQHQnSXFZct/view',
      image: '/certifications/dsa.jpg',
      color: '#06B6D4',
    },
  ];

  const certificates = [
    {
      title: 'NPTEL Cloud Computing',
      date: 'Apr 2025',
      icon: <Cloud size={26} color="white" aria-hidden="true" />,
      link: 'https://drive.google.com/file/d/13f4F4G2TmkfzawUHdpCSQ5p3r3RRIdkv/view',
      color: '#8B5CF6',
    },
    {
      title: 'Bits and Bytes – Google / Coursera',
      date: 'Sep 2024',
      icon: <Monitor size={26} color="white" aria-hidden="true" />,
      link: 'https://www.coursera.org/account/accomplishments/verify/37HZ4SEWJKK1',
      color: '#EC4899',
    },
    {
      title: 'Cyber Security Basics – MindLuster',
      date: 'Feb 2024',
      icon: <Shield size={26} color="white" aria-hidden="true" />,
      link: 'https://www.mindluster.com/student/certificate/12656117085',
      color: '#F59E0B',
    },
    {
      title: 'Responsive Web Design – FreeCodeCamp',
      date: 'Nov 2023',
      icon: <Globe size={26} color="white" aria-hidden="true" />,
      link: 'https://www.freecodecamp.org/certification/fcc4c6d589a-aa4f-4a8f-916e-36ba04ea48ca/responsive-web-design',
      color: '#10B981',
    },
  ];

  return (
    <section id="certifications" className="section">
      <h2 className="section-title">
        Certificates &amp; <span className="text-gradient">Training</span>
      </h2>
      <div className="cert-container">
        {/* Training */}
        <div className="training-column animate-fade-up">
          <h3 className="cert-section-heading">
            <BookOpen size={24} className="text-teal" aria-hidden="true" /> Training Programs
          </h3>
          {training.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel cert-card cert-card--link"
              style={{ '--card-accent': item.color }}
            >
              {item.image && (
                <div className="cert-image-wrapper">
                  <img
                    src={item.image}
                    alt={`${item.title} training certificate`}
                    className="project-image"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}

              <div className="cert-card-body">
                <div className="cert-header">
                  <h4>{item.title}</h4>
                  <span className="cert-date">{item.date}</span>
                </div>
                <p className="cert-desc">{item.desc}</p>
                <div className="project-tags">
                  {item.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Certificates */}
        <div className="certs-column animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <h3 className="cert-section-heading">
            <Award size={24} className="text-teal" aria-hidden="true" /> Certifications
          </h3>
          <div className="certs-list">
            {certificates.map((cert) => (
              <a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel cert-list-item"
                style={{ '--card-accent': cert.color }}
              >
                <div
                  className="cert-list-icon"
                  style={{ background: cert.color, boxShadow: `0 4px 15px ${cert.color}40` }}
                >
                  {cert.icon}
                </div>
                <div className="cert-list-content">
                  <h4>{cert.title}</h4>
                  <span className="cert-list-date">{cert.date}</span>
                </div>
                <div className="cert-list-bookmark" aria-hidden="true">
                  <Bookmark size={24} color={cert.color} strokeWidth={1.5} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
