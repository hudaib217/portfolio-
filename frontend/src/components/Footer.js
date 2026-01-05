import React from 'react';
import './Footer.css';

function Footer({ social }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            Portfolio
          </div>
          {social && (
            <div className="footer-social">
              <a href={social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={social.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
            </div>
          )}
          <p className="footer-copyright">
            &copy; {currentYear} John Doe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
