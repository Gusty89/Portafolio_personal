import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import ScrollToTop from './components/ScrollToTop.jsx'; // Importa el componente
import './styles/base.css';
import './styles/box.css'
import './styles/button.css';
import './styles/navbar.css';
import './styles/experience.css';
import './styles/hero.css';
import './styles/projects.css';
import './styles/certifications.css';
import './styles/contact.css';
import './styles/footer.css';
import './styles/readsection.css';
import './styles/theme.css'; // Debe ir aquí para sobrescribir los estilos de luz
import './styles/mobile.css'; // Siempre al final para manejar el responsive

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop /> {/* Colócalo aquí */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);