import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import ReadSection from './ReadSection.jsx';
import '../styles/contact.css';

function Contact({ theme }) {
  const [state, handleSubmit] = useForm("mrewwdld");

  const contactText = `Contacto y colaboraciones. 
  ¿Tienes una propuesta laboral o un proyecto en mente? 
  Escríbeme y conversemos`;

  const channelsText = `Canales Directos. También puedes contactarme mediante mis redes profesionales o correo directo: Correo Electrónico: paniaguagustavodavid@gmail.com. LinkedIn: linkedin.com/in/gustavo-david-paniagua. GitHub: github.com/Gusty89.`;

  return (
    <section className={`section contact-section ${theme || ''}`} aria-labelledby="contact-title">
      <div className="contact-container">
        
        {/* Encabezado de Sección */}
        <div className="contact-header">
          <div>
            <h2 id="contact-title" className="section-title-gradient">Contacto & Colaboraciones</h2>
            <p className="contact-subtitle">
              ¿Tienes una propuesta laboral o un proyecto en mente? Escríbeme y conversemos.
            </p>
          </div>
          <div className="contact-speech">
            <ReadSection 
              text={contactText} 
              ariaLabel="Escuchar sección de contacto" 
            />
          </div>
        </div>

        <div className="contact-content-grid">
          
          {/* Formulario de Mensaje */}
          <div className="contact-form-card">
            {state.succeeded ? (
              <div className="form-success-box">
                <div className="success-icon">✓</div>
                <h3>¡Mensaje enviado con éxito!</h3>
                <p>Gracias por ponerte en contacto. Responderé a tu correo a la brevedad.</p>
                <ReadSection 
                  text="¡Mensaje enviado con éxito! Gracias por ponerte en contacto. Responderé a tu correo a la brevedad." 
                  ariaLabel="Escuchar confirmación de envío" 
                />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Tu Correo Electrónico
                  </label>
                  <input 
                    id="email" 
                    type="email" 
                    name="email" 
                    required 
                    placeholder="ejemplo@correo.com" 
                    className="form-input"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="form-error" />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Tu Mensaje
                  </label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    rows="5" 
                    placeholder="Hola Gustavo, me gustaría conversar sobre un proyecto..." 
                    className="form-textarea"
                  ></textarea>
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="form-error" />
                </div>

                <button 
                  type="submit" 
                  disabled={state.submitting} 
                  className="btn-contact-submit"
                >
                  {state.submitting ? (
                    <span>Enviando mensaje...</span>
                  ) : (
                    <>
                      <span>Enviar mensaje</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-send-icon"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Información y Canales Directos */}
          <div className="contact-info-card">
            <div className="info-card-header">
              <h3 className="info-card-title">Canales Directos</h3>
              <ReadSection 
                text={channelsText} 
                ariaLabel="Escuchar canales directos de contacto" 
              />
            </div>
            <p className="info-card-desc">
              También puedes contactarme mediante mis redes profesionales o correo directo:
            </p>

            <div className="contact-channels-list">
              
              <a href="mailto:paniaguagustavodavid@gmail.com" className="channel-item">
                <div className="channel-icon-wrap email-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div className="channel-details">
                  <span className="channel-label">Correo Electrónico</span>
                  <span className="channel-value">paniaguagustavodavid@gmail.com</span>
                </div>
              </a>

              <a 
                href="https://www.linkedin.com/in/gustavo-david-paniagua/" 
                target="_blank" 
                rel="noreferrer" 
                className="channel-item"
              >
                <div className="channel-icon-wrap linkedin-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                </div>
                <div className="channel-details">
                  <span className="channel-label">LinkedIn</span>
                  <span className="channel-value">linkedin.com/in/gustavo-david-paniagua</span>
                </div>
              </a>

              <a 
                href="https://github.com/Gusty89" 
                target="_blank" 
                rel="noreferrer" 
                className="channel-item"
              >
                <div className="channel-icon-wrap github-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.82-.26.82-.58 0-.28-.01-1.03-.02-2.03-3.34.73-4.04-1.6-4.04-1.6-.54-1.4-1.33-1.77-1.33-1.77-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.24 1.83 1.24 1.07 1.82 2.8 1.3 3.48.99.11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.92 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.78.84 1.24 1.91 1.24 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22 0 1.6-.01 2.88-.01 3.28 0 .32.22.69.83.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
                </div>
                <div className="channel-details">
                  <span className="channel-label">GitHub</span>
                  <span className="channel-value">github.com/Gusty89</span>
                </div>
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;