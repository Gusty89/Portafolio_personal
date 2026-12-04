import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer({ theme }) {
  return (
    <footer className={`site-footer ${theme}`}>
      <div className="footer-content">
        {/* Navegación interna entre rutas */}
        <nav className="footer-nav" aria-label="Navegación del pie de página">
          <Link to="/">Inicio</Link>
          <Link to="/experiencia">Experiencia</Link>
          <Link to="/proyectos">Proyectos</Link>
          <Link to="/certificaciones">Certificaciones</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>

        {/* Enlaces a redes y contacto externo */}
        <div className="footer-links">
          <a
            href="https://github.com/Gusty89"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub de Gustavo Paniagua"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/gustavo-david-paniagua/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn de Gustavo Paniagua"
          >
            LinkedIn
          </a>
          <a
            href="mailto:paniaguagustavodavid@gmail.com"
            aria-label="Enviar correo electrónico"
          >
            Email
          </a>
        </div>

        {/* Datos y Copyright */}
        <div className="footer-info">
          <p>Analista de Sistemas | Desarrollador Web | Soporte Técnico</p>
          <p>© {new Date().getFullYear()} Gustavo David Paniagua. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;