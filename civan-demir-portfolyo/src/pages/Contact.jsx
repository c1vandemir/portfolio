import React, { useContext, useState } from 'react';
import './Contact.css';
import { LanguageContext } from '../context/LanguageContext';
import profileData from '../data/profile.json'; 

const Contact = () => {
  const { t } = useContext(LanguageContext);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState(null); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();     

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    console.log('Form Gönderildi:', formData); 
    setStatus('success');

    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => {
      setStatus(null);
    }, 3000);
  };

  return (
    <div className="contact-container">
      <h1 style={{ textAlign: 'center' }}>{t('contactPage.title')}</h1>

      {status === 'success' && (
        <div className="message-box success">{t('contactPage.success')}</div>
      )}
      {status === 'error' && (
        <div className="message-box error">{t('contactPage.error')}</div>
      )}

      <br />

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>{t('contactPage.name')}</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="Adınız..." 
          />
        </div>

        <div className="form-group">
          <label>{t('contactPage.email')}</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="ornek@email.com" 
          />
        </div>

        <div className="form-group">
          <label>{t('contactPage.subject')}</label>
          <input 
            type="text" 
            name="subject" 
            value={formData.subject} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group">
          <label>{t('contactPage.message')}</label>
          <textarea 
            name="message" 
            rows="5" 
            value={formData.message} 
            onChange={handleChange} 
          ></textarea>
        </div>

        <button type="submit" className="btn-primary">
          {t('contactPage.send')}
        </button>
      </form>

  
      <div className="social-links-container">
        <h3>Sosyal Medya</h3>
        <div className="social-icons">
          {Object.entries(profileData.social).map(([key, url]) => (
            <a key={key} href={url} target="_blank" className="social-icon">
              {key.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;