import React, { useContext } from 'react';
import './Skills.css';
import { LanguageContext } from '../context/LanguageContext';
import skillsData from '../data/skills.json';

const Skills = () => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="skills-container">
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>
        {t('skillsPage.title')}
      </h1>

      <div className="skills-grid">
        {skillsData.map((category, index) => (
          <div key={index} className="skill-category">
            <h3>{category.category}</h3>

            <div className="skill-list">
              {category.items.map((skill, subIndex) => (
                <div key={subIndex} className="skill-item">
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>%{skill.level}</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;