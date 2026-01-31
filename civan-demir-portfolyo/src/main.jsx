import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' 

import { ThemeProvider } from './context/ThemeContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  
    <BrowserRouter>

      <ThemeProvider> 

        <LanguageProvider>
          
          <App />
          
        </LanguageProvider>
      
      </ThemeProvider>
    
    </BrowserRouter>
    
  </React.StrictMode>,
)