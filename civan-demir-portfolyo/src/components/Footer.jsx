import React from 'react';
import './Footer.css';
import profileData from '../data/profile.json';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        &copy; {currentYear} {profileData.name} - Web Teknolojileri Dönem Projesi
      </p>
      
      <div className="footer-links">
        {Object.entries(profileData.social).map(([key, url]) => (
          <a key={key} href={url} target="_blank" className="footer-link">
            {key.toUpperCase()}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;