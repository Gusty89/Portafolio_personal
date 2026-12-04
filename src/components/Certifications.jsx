import { useState } from 'react';
import ReadSection from './ReadSection.jsx';
import '../styles/certifications.css';

const certifications = [
  {
    title: 'Introducción a la Ciberseguridad',
    issuer: 'Cisco Networking Academy',
    date: '19 de marzo de 2025',
    description: 'Certificado emitido por Cisco Networking Academy tras completar el curso de fundamentos en seguridad informática.',
    whatLearned: 'Conceptos básicos de ciberseguridad, protección contra amenazas, controles de acceso, redes seguras y mejores prácticas para la defensa digital.',
    image: '/certificates/Ciberseguridad.jpeg',
  },
  {
    title: 'Python',
    issuer: 'Santander Open Academy',
    date: '9 de julio de 2025',
    description: 'Certificado de finalización del curso de Python de 8 horas, con 2 módulos y una autoevaluación aprobada.',
    whatLearned: 'Programación en Python, manejo de variables, estructuras de control, funciones y automatización de tareas básicas.',
    image: '/certificates/Python.jpeg',
  },
  {
    title: 'Gestión de Proyectos y Fundamentos de metodología Agile',
    issuer: 'Santander Open Academy',
    date: '16 de julio de 2025',
    description: 'Certificado de finalización del curso de 8 horas que cubre gestión de proyectos y conceptos fundamentales de metodologías ágiles.',
    whatLearned: 'Principios Agile, trabajo en equipo, planificación iterativa, prioridades de valor y coordinación efectiva en proyectos tecnológicos.',
    image: '/certificates/Agiles.jpeg',
  },
  {
    title: 'IT Customer Support Basics',
    issuer: 'Cisco Networking Academy',
    date: '25 de febrero de 2026',
    description: 'Certificado de Cisco Networking Academy por completar el curso sobre soporte técnico y atención al cliente en entornos IT.',
    whatLearned: 'Resolución de problemas, soporte al usuario, procesos de servicio y comunicación efectiva dentro de equipos de tecnología.',
    image: '/certificates/Soporte.jpeg',
  },
];

function Certifications({ theme }) {
  const [activeImage, setActiveImage] = useState(null);
  const [activeTitle, setActiveTitle] = useState('');

  const openImage = (image, title) => {
    setActiveImage(image);
    setActiveTitle(title);
  };

  const closeImage = () => {
    setActiveImage(null);
    setActiveTitle('');
  };

  const certificationsText = ['Certificaciones y Capacitaciones', 'Validación de competencias técnicas en Ciberseguridad, Programación, Agilidad y Soporte IT',
    ...certifications.map((cert) => {
      return `${cert.title}. ${cert.issuer}. ${cert.date}. ${cert.description}. Lo que aprendí: ${cert.whatLearned}`;
    }),
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={`section certifications-section ${theme || ''}`} aria-labelledby="certifications-title">
      <div className="certifications-container">
        
        {/* Encabezado */}
        <div className="certifications-header">
          <div>
            <h2 id="certifications-title" className="section-title-gradient">Certificaciones & Capacitaciones</h2>
            <p className="certifications-subtitle">
              Validación de competencias técnicas en Ciberseguridad, Programación, Agilidad y Soporte IT
            </p>
          </div>
          <div className="certifications-speech">
             <ReadSection text={certificationsText} ariaLabel="Escuchar la sección de certificaciones" />
          </div>
        </div>

        {/* Grilla de Certificaciones */}
        <div className="certifications-grid">
          {certifications.map((cert) => (
            <article className="certification-card" key={cert.title}>
              <div className="certification-card-header">
                <div className="certification-img-wrapper">
                  <img
                    src={cert.image}
                    alt={`Certificado de ${cert.title} - ${cert.issuer}`}
                    className="certification-image"
                    onClick={() => openImage(cert.image, cert.title)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        openImage(cert.image, cert.title);
                      }
                    }}
                  />
                  <span className="zoom-hint">🔍 Ampliar</span>
                </div>

                <div className="certification-meta">
                  <h3 className="cert-title">{cert.title}</h3>
                  <div className="cert-badges">
                    <span className="cert-issuer-badge">{cert.issuer}</span>
                    <span className="cert-date-badge">{cert.date}</span>
                  </div>
                </div>
              </div>

              <div className="certification-body">
                <p className="cert-description">{cert.description}</p>
                <div className="cert-learned-box">
                  <strong>💡 Lo que aprendí:</strong> {cert.whatLearned}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Footer Informativo */}
        <div className="cert-info-footer">
          <p>
            Para consultar acreditaciones adicionales, licencias o más detalles académicos, visita mi perfil profesional en{' '}
            <a
              href="https://www.linkedin.com/in/gustavo-david-paniagua/"
              target="_blank"
              rel="noreferrer"
              className="cert-linkedin-link"
            >
              LinkedIn ↗
            </a>
          </p>
        </div>
      </div>

      {/* Modal de Imagen a Pantalla Completa */}
      {activeImage && (
        <div className="image-modal-overlay" onClick={closeImage}>
          <div className="image-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="image-modal-close"
              onClick={closeImage}
              aria-label="Cerrar imagen"
            >
              ✕
            </button>
            <img src={activeImage} alt={activeTitle} className="image-modal-img" />
            <p className="image-modal-caption">{activeTitle}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certifications;