import React from 'react';
import './About.css';

function About({ about }) {
  if (!about) return null;

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-image">
            <div className="image-placeholder">
              {about.name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
          <div className="about-text">
            <h3>Hello! I'm {about.name}</h3>
            <p className="title">{about.title}</p>
            <p className="bio">{about.bio}</p>
            <div className="about-info">
              <div className="info-item">
                <span className="label">Email:</span>
                <span className="value">{about.email}</span>
              </div>
              <div className="info-item">
                <span className="label">Location:</span>
                <span className="value">{about.location}</span>
              </div>
            </div>
            <a href="#contact" className="btn btn-primary">Let's Talk</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
