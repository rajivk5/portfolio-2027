import React, { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { FiCalendar, FiGithub, FiLinkedin, FiMapPin } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import './Contact.css';

const socialLinks = [
  {
    label: 'Rajiv Kumar on GitHub (opens in a new tab)',
    href: 'https://github.com/rajivr021',
    Icon: FiGithub,
  },
  {
    label: 'Rajiv Kumar on LinkedIn (opens in a new tab)',
    href: 'https://www.linkedin.com/in/rajiv-kumar-574292212',
    Icon: FiLinkedin,
  },
  {
    label: 'Rajiv Kumar on LeetCode (opens in a new tab)',
    href: 'https://leetcode.com/u/rajivk5/',
    Icon: SiLeetcode,
  },
];

function Contact() {
  const [state, handleSubmit] = useForm('xwpbboql');
  const [isHovered, setIsHovered] = useState(false);

  if (state.succeeded) {
    return (
      <section id="contact" className="contact-section success-view" role="status">
        <div className="success-message">
          <h2>Message Sent!</h2>
          <p>I'll get back to you soon. Meanwhile, why not check out my other projects?</p>
          <div className="success-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                fill="currentColor"
                d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z"
              />
            </svg>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-layout">
        <div className="contact-info">
          <p className="contact-eyebrow">
            <span className="contact-status-dot" aria-hidden="true" />
            Get in touch
          </p>
          <h2 id="contact-title" className="contact-title">
            Contact <span className="contact-title-accent">Me</span>
          </h2>
          <p className="contact-description">
            Have a project idea, job opportunity, or just want to say hi? I’d love
            to hear from you. Let’s create something amazing together.
          </p>

          <div className="contact-facts" aria-label="Contact details">
            <div className="contact-fact">
              <span className="contact-fact-icon" aria-hidden="true">
                <FiMapPin />
              </span>
              <span className="contact-fact-copy">
                <span className="contact-fact-label">Location</span>
                <span className="contact-fact-value">New Delhi, India</span>
              </span>
            </div>
            <div className="contact-fact">
              <span className="contact-fact-icon" aria-hidden="true">
                <FiCalendar />
              </span>
              <span className="contact-fact-copy">
                <span className="contact-fact-label">Availability</span>
                <span className="contact-fact-value">Open to new opportunities</span>
              </span>
            </div>
          </div>

          <nav className="contact-socials" aria-label="Connect with Rajiv">
            <p className="contact-socials-title">Connect with me</p>
            <div className="contact-social-links">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={href}
                  className="contact-social-link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon aria-hidden="true" focusable="false" />
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="contact-form-panel">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-fields">
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">Full Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Your name"
                  autoComplete="name"
                  aria-required="true"
                  required
                />
                <ValidationError
                  prefix="Name"
                  field="name"
                  errors={state.errors}
                  className="validation-error"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="you@example.com"
                  autoComplete="email"
                  inputMode="email"
                  aria-required="true"
                  required
                />
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                  className="validation-error"
                />
              </div>

              <div className="form-group form-group-wide">
                <label htmlFor="contact-subject" className="form-label">Subject</label>
                <select
                  id="contact-subject"
                  name="subject"
                  className="form-select"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>Select a topic</option>
                  <option value="Project inquiry">Project inquiry</option>
                  <option value="Job opportunity">Job opportunity</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Other">Other</option>
                </select>
                <ValidationError
                  prefix="Subject"
                  field="subject"
                  errors={state.errors}
                  className="validation-error"
                />
              </div>

              <div className="form-group form-group-wide">
                <label htmlFor="contact-message" className="form-label">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me about your project, idea or role..."
                  aria-required="true"
                  rows="4"
                  required
                />
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                  className="validation-error"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={state.submitting}
              className="submit-button"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <span className="button-text">
                {state.submitting ? 'Sending...' : 'Send Message'}
              </span>
              <span
                className="button-highlight"
                aria-hidden="true"
                style={{
                  width: isHovered ? '100%' : '0%',
                  backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.16)' : 'transparent',
                }}
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
