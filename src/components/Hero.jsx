import React, { useState } from 'react';
import { Download, ArrowDown, Mail, Github, Linkedin } from 'lucide-react';

function Hero() {
  const [isGlowing, setIsGlowing] = useState(false);

  return (
    <section id="home" className="hero section animate-fade-up" style={{ animationDelay: '0.15s' }}>
      <div className="hero-container">
        <div className="hero-content">
          <div className="status-badge glass-panel">
            <span className="status-dot" aria-hidden="true"></span>
            Open to Opportunities
          </div>

          <h1 className="hero-title">
            <span className="hero-greeting">Hello, I am</span>
            Thotamsetty <br />
            <span className="text-gradient">Rithwik</span>
          </h1>

          <p className="hero-subtitle">
            Aspiring Software Developer <span className="hero-divider" aria-hidden="true">|</span> Data Science Enthusiast
          </p>

          <p className="hero-description">
            Building intelligent applications with code, data and technology.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=19XofuK-rMheJAFzo9IkmUVp3TbH0LuUo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <span>Download CV</span>
              <Download size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/Rithwik4014"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="glass-panel social-icon-btn"
            >
              <Github size={22} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/rithwik89"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass-panel social-icon-btn"
            >
              <Linkedin size={22} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              aria-label="Jump to contact section"
              className="glass-panel social-icon-btn social-icon-btn--pink"
            >
              <Mail size={22} aria-hidden="true" />
            </a>
          </div>
        </div>

        <button
          type="button"
          className={`hero-image-wrapper ${isGlowing ? 'glow-active' : ''}`}
          onClick={() => setIsGlowing((prev) => !prev)}
          aria-label="Toggle glow effect on profile photo"
          aria-pressed={isGlowing}
        >
          <img
            src="/profile.jpg"
            alt="Portrait of Thotamsetty Rithwik"
            className="hero-image"
            width="350"
            height="350"
            loading="eager"
            decoding="async"
          />
        </button>
      </div>
    </section>
  );
}

export default Hero;
