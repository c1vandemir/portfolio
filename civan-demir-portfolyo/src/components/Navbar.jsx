import { useNavigate } from 'react-router-dom';
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import { ThemeContext } from '../context/ThemeContext';
import { LanguageContext } from '../context/LanguageContext';


const Navbar = () => {
  
  const { theme, toggleTheme } = useContext(ThemeContext);

  const { language, toggleLanguage, t } = useContext(LanguageContext);

  return (
   
    <nav className="navbar">
      
      <div className="nav-brand">
        <Link to="/" className="nav-link">Cıvan Demir</Link>
      </div>

      <ul className="nav-links">
        
        <li><Link to="/" className="nav-link">{t('nav.home')}</Link></li>
        
        <li><Link to="/about" className="nav-link">{t('nav.about')}</Link></li>
        
        <li><Link to="/skills" className="nav-link">{t('nav.skills')}</Link></li>
        
        <li><Link to="/projects" className="nav-link">{t('nav.projects')}</Link></li>
        
        <li><Link to="/iletisim" className="nav-link">{t('nav.contact')}</Link></li>

        <li>
          <button onClick={toggleTheme} className="btn-toggle">
          
            {theme === 'light' ? ` ${t('theme.dark')}` : ` ${t('theme.light')}`}
          </button>
        </li>

        <li>
          <button onClick={toggleLanguage} className="btn-toggle">
         
            {language === 'tr' ? 'EN' : 'TR'}
          </button>
        </li>

      </ul>
    </nav>
  );
};

export default Navbar;