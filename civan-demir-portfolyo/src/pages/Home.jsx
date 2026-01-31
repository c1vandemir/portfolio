import React, { useContext } from 'react';
import './Home.css';
import { LanguageContext } from '../context/LanguageContext';
import profileData from '../data/profile.json'; 

const Home = () => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="page-container">
      <section className="hero-section">
        
       
        <div className="hero-content">
          <h1>{profileData.name}</h1>
          <h2>{profileData.title}</h2>
          <p>{profileData.bio}</p>

          <div className="hero-buttons">
            <a href={profileData.cvFile} download className="btn-primary">
              {t('downloadCV')}
            </a>
          </div>
        </div>

       
        <div className="hero-image">
          <img src={profileData.avatar} alt={profileData.name} />
        </div>

      </section>
    </div>
  );
};

export default Home;