import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Achievements from './components/Achievements';

function App() {
  return (
    <div className="app-container">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="ambient-blob blob-1" aria-hidden="true"></div>
      <div className="ambient-blob blob-2" aria-hidden="true"></div>
      <div className="ambient-blob blob-3" aria-hidden="true"></div>

      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Experience />
      </main>
      <Contact />
    </div>
  );
}

export default App;
