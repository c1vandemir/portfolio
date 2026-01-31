import React, { useContext } from 'react';
import './About.css';
import { LanguageContext } from '../context/LanguageContext';
import profileData from '../data/profile.json';

const About = () => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="about-container">
      <h1>{t('about.title')}</h1>
      
    
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
        {profileData.bio}
      </p>

    
      <h2 className="section-title">{t('about.education')}</h2>
      <div className="timeline">
        {profileData.education.map((edu, index) => (
          <div key={index} className="timeline-item">
            <h3>{edu.school}</h3>
            <h4>{edu.department}</h4>
            <span className="timeline-date">{edu.date}</span>
            <p>{edu.description}</p>
          </div>
        ))}
      </div>

     
      <h2 className="section-title">{t('about.experience')}</h2>
      <div className="timeline">
        {profileData.experience.map((exp, index) => (
          <div key={index} className="timeline-item">
            <h3>{exp.company}</h3>
            <h4>{exp.position}</h4>
            <span className="timeline-date">{exp.date}</span>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>

      
      <h2 className="section-title">{t('about.hobbies')}</h2>
      <div className="hobbies-list">
        {profileData.hobbies.map((hobby, index) => (
          <span key={index} className="hobby-tag">
            {hobby}
          </span>
        ))}
      </div>
    </div>
  );
};

export default About;