import React from 'react';
import './Hero.css';

function Hero({ about, social }) {
  if (!about) return null;

  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <h1>Hi, I'm <span className="highlight">{about.name}</span></h1>
        <h2>{about.title}</h2>
        <p>{about.bio}</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Get In Touch</a>
        </div>
        {social && (
          <div className="social-links">
            <a href={social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={social.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
          </div>
        )}
      </div>
      <div className="hero-bg"></div>
    </section>
  );
}

export default Hero;
