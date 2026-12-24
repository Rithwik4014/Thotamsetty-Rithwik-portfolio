import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, CheckCircle2 } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:rithwikthotamsetty00@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="section contact-section">
      <h2 className="section-title">
        Get In <span className="text-gradient">Touch</span>
      </h2>
      <p className="contact-intro">
        I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
      </p>

      <div className="contact-form-wrapper">
        <form className="glass-panel contact-form animate-fade-up" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="contact-name">Full Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Your Name"
              autoComplete="name"
              required
              value={formData.name}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, name: e.target.value }));
                setSubmitted(false);
              }}
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              value={formData.email}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, email: e.target.value }));
                setSubmitted(false);
              }}
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="How can we help?"
              rows="4"
              required
              value={formData.message}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, message: e.target.value }));
                setSubmitted(false);
              }}
            />
          </div>

          <button type="submit" className="contact-submit-btn">
            Send Message
          </button>

          {submitted && (
            <p className="form-feedback" role="status">
              <CheckCircle2 size={16} aria-hidden="true" />
              Opening your email client to send the message to rithwikthotamsetty00@gmail.com.
            </p>
          )}
        </form>
      </div>

      <div className="contact-direct-links">
        <a href="mailto:rithwikthotamsetty00@gmail.com" className="btn btn-secondary">
          <Mail size={18} aria-hidden="true" /> rithwikthotamsetty00@gmail.com
        </a>
        <a href="tel:+917619789789" className="btn btn-secondary">
          <Phone size={18} aria-hidden="true" /> +91 7619789789
        </a>
      </div>

      <div className="contact-social-links">
        <a
          href="https://www.linkedin.com/in/rithwik89"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="contact-social-icon"
        >
          <Linkedin size={26} aria-hidden="true" />
        </a>
        <a
          href="https://github.com/Rithwik4014"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="contact-social-icon contact-social-icon--pink"
        >
          <Github size={26} aria-hidden="true" />
        </a>
      </div>

      <p className="footer-credit">
        Designed &amp; Built by <span className="text-gradient footer-credit-name">Thotamsetty Rithwik</span>
      </p>
    </footer>
  );
}

export default Contact;
