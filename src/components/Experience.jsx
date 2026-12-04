import { useState, useRef, useEffect } from "react";
import { experiences } from "../data/experience";
import ReadSection from "./ReadSection";
import "../styles/experience.css";

function Experience({ theme }) {
  const [activeGallery, setActiveGallery] = useState(null);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(null);

  // Referencia para el carrusel de las experiencias de soporte
  const supportScrollRef = useRef(null);

  // Separamos: experiencias repetitivas de soporte vs experiencias individuales
  const soporteExperiences = experiences.filter(
    (exp) => exp.role.toLowerCase().includes("soporte")
  );
  const webExperiences = experiences.filter(
    (exp) => !exp.role.toLowerCase().includes("soporte")
  );

  const handleSupportScroll = (direction) => {
    if (!supportScrollRef.current) return;
    const scrollAmount = supportScrollRef.current.clientWidth * 0.85;
    supportScrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const isEmbedVideo = (url) =>
    url.includes("youtube.com") || url.includes("youtu.be") || url.includes("vimeo.com");

  const openGallery = (item) => {
    setActiveGallery(item);
    setSelectedMediaIndex(null);
  };

  const closeAll = () => {
    setActiveGallery(null);
    setSelectedMediaIndex(null);
  };

  const closeViewer = () => {
    setSelectedMediaIndex(null);
  };

  const nextMedia = () => {
    if (!activeGallery) return;
    setSelectedMediaIndex((prev) => (prev + 1) % activeGallery.media.length);
  };

  const prevMedia = () => {
    if (!activeGallery) return;
    setSelectedMediaIndex(
      (prev) => (prev - 1 + activeGallery.media.length) % activeGallery.media.length
    );
  };

  // Navegación con teclado (Esc, Flecha Izquierda y Flecha Derecha)
  useEffect(() => {
    if (!activeGallery) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (selectedMediaIndex !== null) {
          closeViewer();
        } else {
          closeAll();
        }
      } else if (selectedMediaIndex !== null && activeGallery.media.length > 1) {
        if (e.key === "ArrowRight") nextMedia();
        if (e.key === "ArrowLeft") prevMedia();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeGallery, selectedMediaIndex]);

  const currentMedia =
    selectedMediaIndex !== null ? activeGallery?.media?.[selectedMediaIndex] : null;

  // Construcción completa de todo experience.js manteniendo pausas limpias por oración
  const experienceSpeechText = [
    "Experiencia.",
    "Casos de intervención en Soporte IT, Mantenimiento de Hardware, Desarrollo Web, y soluciones de infraestructura tecnológica.",
    ...experiences.map((exp) => {
      const isSoporte = exp.role.toLowerCase().includes("soporte");
      const header = isSoporte
        ? `Caso ${exp.id}: ${exp.role} en ${exp.company}. Período: ${exp.period}.`
        : `${exp.role} en ${exp.company.replace(/•/g, ",")}. Período: ${exp.period}.`;

      const cleanDescription = exp.description
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .join(" ");

      const skillsText =
        Array.isArray(exp.skills) && exp.skills.length > 0
          ? `Tecnologías y competencias: ${exp.skills.join(", ")}.`
          : "";

      return `${header}\n${cleanDescription}\n${skillsText}`;
    }),
  ].join("\n");

  return (
    <section id="experience" className={`section experience-section ${theme || ""}`} aria-labelledby="experience-title">
      <div className="experience-container">
        
        {/* Encabezado Armonizado */}
        <div className="section-header">
          <div>
            <h2 id="experience-title" className="section-title-gradient">Experiencia</h2>
            <p className="section-subtitle">
              Casos de intervención en Soporte IT, Mantenimiento de Hardware, Desarrollo Web, y soluciones de infraestructura tecnológica.
            </p>
          </div>
          <div className="experience-speech">
            <ReadSection
              text={experienceSpeechText}
              ariaLabel="Escuchar sección de experiencia"
            />
          </div>
        </div>

        {/* Timeline Principal */}
        <div className="timeline">

          {/* 1. GRUPO LINKEDIN: Experiencias de Soporte con Carrusel Horizontal */}
          {soporteExperiences.length > 0 && (
            <div className="timeline-item">
              <div className="timeline-card group-card">
                <div className="group-header">
                  <div>
                    <h3 className="timeline-role">Soporte Técnico y Mantenimiento preventivo de Hardware</h3>
                    <span className="timeline-company">Servicio Técnico Independiente • Julio 2026 - Actualidad</span>
                  </div>
                  <div className="group-nav-btns">
                    <button
                      type="button"
                      className="slider-arrow-btn"
                      onClick={() => handleSupportScroll("left")}
                      aria-label="Caso anterior"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="slider-arrow-btn"
                      onClick={() => handleSupportScroll("right")}
                      aria-label="Siguiente caso"
                    >
                      ›
                    </button>
                  </div>
                </div>

                {/* Sub-carrusel horizontal para cada caso repetitivo */}
                <div className="nested-horizontal-slider" ref={supportScrollRef}>
                  {soporteExperiences.map((item) => (
                    <div key={item.id} className="nested-case-card">
                      <div className="nested-case-header">
                        <span className="case-badge">Caso #{item.id}</span>
                        <span className="timeline-period">{item.period}</span>
                      </div>

                      <div className="nested-case-body">
                        <p className="timeline-desc">{item.description}</p>
                      </div>

                      {item.media && item.media.length > 0 && (
                        <div className="gallery-action-wrap">
                          <button
                            type="button"
                            className="button-gallery"
                            onClick={() => openGallery(item)}
                          >
                            <span>📸 Ver galería de fotos y videos ({item.media.length})</span>
                          </button>
                        </div>
                      )}

                      <div className="timeline-skills">
                        {item.skills.map((skill, idx) => (
                          <span key={idx} className="skill-badge">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. EXPERIENCIA INDEPENDIENTE: Desarrollo Web / Infraestructura */}
          {webExperiences.map((item) => {
            const hasVideos = item.media?.some((m) => m.type === "video");
            return (
              <div key={item.id} className="timeline-item">
                <div className="timeline-card">
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-role">{item.role}</h3>
                      <span className="timeline-company">{item.company}</span>
                    </div>
                    <span className="timeline-period">{item.period}</span>
                  </div>

                  <p className="timeline-desc">{item.description}</p>

                  {item.media && item.media.length > 0 && (
                    <div className="gallery-action-wrap">
                      <button
                        type="button"
                        className="button-gallery"
                        onClick={() => openGallery(item)}
                      >
                        <span>
                          📸 {hasVideos ? "Ver galería de fotos y videos" : "Ver guía paso a paso"} ({item.media.length})
                        </span>
                      </button>
                    </div>
                  )}

                  <div className="timeline-skills">
                    {item.skills.map((skill, idx) => (
                      <span key={idx} className="skill-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* Modal 1: Miniaturas */}
      {activeGallery && selectedMediaIndex === null && (
        <div className="image-modal-overlay" onClick={closeAll}>
          <div className="image-modal media-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="image-modal-close"
              onClick={closeAll}
              aria-label="Cerrar galería"
            >
              ✕
            </button>

            <h3 className="modal-gallery-title">Galería: {activeGallery.role}</h3>

            <div className="experience-gallery modal-grid">
              {activeGallery.media.map((med, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`experience-thumb-btn ${med.type === "video" ? "is-video" : ""}`}
                  onClick={() => setSelectedMediaIndex(idx)}
                  title={med.title || activeGallery.role}
                  aria-label={`Ver ${med.type === "video" ? "video" : "imagen"}: ${med.title || activeGallery.role}`}
                >
                  {med.type === "image" ? (
                    <img
                      src={med.url}
                      alt={med.title || activeGallery.role}
                      className="experience-thumb"
                      loading="lazy"
                    />
                  ) : (
                    <div className="video-thumb-placeholder">
                      {med.thumbnail ? (
                        <img src={med.thumbnail} alt={med.title} className="experience-thumb" />
                      ) : (
                        <div className="experience-thumb video-fallback" />
                      )}
                      <span className="play-icon" aria-hidden="true">▶</span>
                    </div>
                  )}

                  <div className="media-hover-overlay">
                    <span>{med.title || (med.type === "video" ? "Reproducir video" : "Ver imagen")}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Visor de Medios */}
      {activeGallery && currentMedia && (
        <div className="image-modal-overlay" onClick={closeViewer}>
          <div className="image-modal media-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="image-modal-close"
              onClick={closeViewer}
              aria-label="Volver a la galería de miniaturas"
            >
              ✕
            </button>

            {activeGallery.media.length > 1 && (
              <>
                <button
                  type="button"
                  className="gallery-nav-btn prev-btn"
                  onClick={prevMedia}
                  aria-label="Elemento anterior"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="gallery-nav-btn next-btn"
                  onClick={nextMedia}
                  aria-label="Elemento siguiente"
                >
                  ›
                </button>
              </>
            )}

            <div className="media-viewer-content">
              {currentMedia.type === "image" ? (
                <img
                  src={currentMedia.url}
                  alt={currentMedia.title || "Evidencia"}
                  className="image-modal-img"
                />
              ) : isEmbedVideo(currentMedia.url) ? (
                <div className="video-responsive-wrapper">
                  <iframe
                    src={currentMedia.url}
                    title={currentMedia.title || "Video demostrativo"}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <video
                  src={currentMedia.url}
                  controls
                  autoPlay
                  className="modal-video-player"
                >
                  Tu navegador no soporta reproducción de video.
                </video>
              )}
            </div>

            {currentMedia.title && (
              <div className="gallery-footer-info">
                <p className="media-modal-title">
                  ({selectedMediaIndex + 1}/{activeGallery.media.length}) {currentMedia.title}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Experience;