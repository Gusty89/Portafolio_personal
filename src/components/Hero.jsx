import ReadSection from './ReadSection.jsx';

function Hero({ theme }) {
  const heroText = `Disponible para nuevos desafíos. Gustavo David Paniagua, Soporte Técnico IT Nivel 1 y Helpdesk.`;

  const aboutText = `Perfil Profesional y Competencias Técnicas.  
  Graduado como Técnico Analista de Sistemas en la Universidad Nacional de José C. Paz (UNPAZ). 
  Enfoque integral en Mantenimiento Informático, 
  Asistencia Técnica y Soporte de Sistemas.

  
Hardware y Mantenimiento: Diagnóstico y reparación integral de PC de escritorio y laptops.
Mantenimiento preventivo, armado y limpieza de hardware.
Reemplazo de componentes, almacenamiento y pasta térmica.
Sistemas Operativos y Virtualización: Instalación y puesta a punto de Windows y Linux.
Despliegue y pruebas en entornos virtuales con VirtualBox.
Optimización de recursos y administración del sistema.
Soporte Técnico Nivel 1, Redes y Asistencia Remota:
Asistencia presencial y soporte remoto en tiempo real (AnyDesk, TeamViewer).
Gestión de dominios, configuración de registros DNS y certificados SSL/TLS con Cloudflare.
Redacción de guías de usuario y documentación técnica.
Objetivo Profesional: Sumarme a departamentos de tecnología como Soporte Técnico IT Nivel 1, o Analista de Helpdesk, 
aportando diagnóstico certero y rápida resolución de problemas operacionales.`;

  return (
    <>
      {/* SECCIÓN 1: PRESENTACIÓN PRINCIPAL (HERO) */}
      <section id="inicio" className={`hero ${theme}`} aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-identity">
            <div className="hero-photo-wrap">
              <img className="hero-photo" src="/profile.jpg" alt="Gustavo David Paniagua - Soporte Técnico IT" />
            </div>
            <div className="hero-identity-text">
              <span className="hero-badge">Disponible para nuevos desafíos</span>
              <p className="hero-name">Gustavo David Paniagua</p>
              <p className="hero-role">Soporte Técnico IT L1 & Helpdesk</p>
              
              {/* Acciones principales y Redes */}
              <div className="hero-actions-container">
                <a className="btn-primary-cv" href="/Gustavo_David_Paniagua.pdf" download aria-label="Descargar CV en PDF">
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-download"><path d="M12 3v10M8 9l4 4 4-4M4 17h16" /></svg>
                  <span>Descargar CV</span>
                </a>

                <div className="hero-social">
                  <a className="social-link social-link--linkedin" href="https://www.linkedin.com/in/gustavo-david-paniagua/" target="_blank" rel="noreferrer" aria-label="LinkedIn" data-tooltip="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.1 1 2.5 1 4.98 2.12 4.98 3.5zM0 8.8h5V24H0V8.8zm7.5 0h4.8v2.1h.1c.7-1.3 2.4-2.7 5-2.7 5.4 0 6.4 3.5 6.4 8V24h-5V15.6c0-2.1 0-4.8-2.9-4.8-2.9 0-3.3 2.2-3.3 4.6V24H7.5V8.8z" /></svg></a>
                  <a className="social-link social-link--github" href="https://github.com/Gusty89" target="_blank" rel="noreferrer" aria-label="GitHub" data-tooltip="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.82-.26.82-.58 0-.28-.01-1.03-.02-2.03-3.34.73-4.04-1.6-4.04-1.6-.54-1.4-1.33-1.77-1.33-1.77-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.24 1.83 1.24 1.07 1.82 2.8 1.3 3.48.99.11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.92 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.78.84 1.24 1.91 1.24 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22 0 1.6-.01 2.88-.01 3.28 0 .32.22.69.83.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" /></svg></a>
                  <a className="social-link social-link--email" href="mailto:paniaguagustavodavid@gmail.com" aria-label="Enviar correo electrónico" data-tooltip="Correo"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4.88l-8 4.99-8-4.99V6l8 4.99L20 6v2.88z" /></svg></a>
                  <a className="social-link social-link--whatsapp" href="https://wa.me/5491167353885" target="_blank" rel="noreferrer" aria-label="WhatsApp" data-tooltip="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.148-.67-1.613-.918-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.005 0C5.37 0 .032 5.435.032 12.072c0 2.095.545 4.137 1.583 5.932L0 24l6.193-1.626a11.75 11.75 0 005.812 1.564h.005c6.634 0 12.072-5.435 12.072-12.072 0-3.228-1.258-6.264-3.543-8.548z" /></svg></a>
                </div>
                
                <div className="hero-audio-btn">
                  <ReadSection text={heroText} preferTTS={true} ariaLabel="Escuchar presentación" />
                </div>
              </div>
            </div>
          </div>

          <div className="hero-title-row">
            <h1 id="hero-title">Garantizo el funcionamiento continuo de tu equipamiento e infraestructura tecnológica.</h1>
          </div>
          <p className="hero-description">
            Diagnóstico y reparación de hardware, mantenimiento preventivo, soporte a usuarios y administración de sistemas operativos.
          </p>
          <div className="hero-speech">
            <ReadSection 
              text="Garantizo el funcionamiento continuo de tu equipamiento e infraestructura tecnológica. Diagnóstico y reparación de hardware, mantenimiento preventivo, soporte a usuarios y administración de sistemas operativos." 
              preferTTS={true} 
              ariaLabel="Escuchar descripción" 
            />
          </div>
        </div>

        {/* TARJETA DE HERRAMIENTAS Y ENTORNO DE SOPORTE */}
        <div className="hero-card">
          <div className="hero-card-content">
            <h2>Herramientas & Entorno IT</h2>
            <div className="tech-stack-icons">
               {/* Windows */}
               <div className="tech-icon" data-tooltip="Windows">
                 <i className="devicon-windows8-original colored"></i>
               </div>
               
               {/* Linux */}
               <div className="tech-icon" data-tooltip="Linux">
                 <i className="devicon-linux-plain colored"></i>
               </div>
               
               {/* AnyDesk */}
               <div className="tech-icon icon-anydesk" data-tooltip="AnyDesk">
                 <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" fill="currentColor">
                   <path d="M8.32 1.002 0 9.322l3.68 3.68 8.32-8.32L8.32 1.002zM15.68 22.998l8.32-8.32-3.68-3.68-8.32 8.32 3.68 3.68zM2.68 18.32l3.68 3.68 4.64-4.64-3.68-3.68-4.64 4.64zm18.64-12.64-3.68-3.68-4.64 4.64 3.68 3.68 4.64-4.64z"/>
                 </svg>
               </div>

               {/* TeamViewer */}
               <div className="tech-icon icon-teamviewer" data-tooltip="TeamViewer">
                 <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" fill="currentColor">
                   <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.273a8.727 8.727 0 1 1 0 17.454 8.727 8.727 0 0 1 0-17.454zM6 10.91v2.18h3.273v2.727h2.727V13.09H12v2.727h2.727V13.09H18V10.91h-3.273V8.182H12v2.727h-0.001V8.182H9.273v2.727H6z"/>
                 </svg>
               </div>
               
               {/* Ubuntu */}
               <div className="tech-icon" data-tooltip="Ubuntu">
                 <i className="devicon-ubuntu-plain colored"></i>
               </div>
               
               {/* VirtualBox */}
               <div className="tech-icon icon-virtualbox" data-tooltip="VirtualBox">
                 <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" fill="currentColor">
                   <path d="M12 0L1.6 6v12L12 24l10.4-6V6L12 0zm8.5 16.7l-8.5 4.9-8.5-4.9V7.3l8.5-4.9 8.5 4.9v9.4zM12 5.5L6.2 8.8v6.4L12 18.5l5.8-3.3V8.8L12 5.5zm-1 3.5h2v3l2.5-1.5 1 1.7L13.8 14h-3.6L7.5 12.2l1-1.7L11 12V9z"/>
                 </svg>
               </div>
               
               {/* PowerShell */}
               <div className="tech-icon" data-tooltip="PowerShell">
                 <i className="devicon-powershell-plain colored"></i>
               </div>
               
               {/* Bash */}
               <div className="tech-icon icon-bash" data-tooltip="Bash">
                 <i className="devicon-bash-plain colored"></i>
               </div>

               {/* Cloudflare */}
               <div className="tech-icon icon-cloudflare" data-tooltip="Cloudflare DNS">
                 <i className="devicon-cloudflare-plain colored"></i>
               </div>

               {/* Gestión de Dominios & DNS */}
               <div className="tech-icon icon-dns" data-tooltip="Dominios, DNS & SSL">
                 <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                   <circle cx="12" cy="12" r="10" />
                   <line x1="2" y1="12" x2="22" y2="12" />
                   <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                 </svg>
               </div>
            </div>
            <p className="hero-description-stack">Sistemas Operativos, asistencia remota, virtualización, comandos y gestión DNS/Cloudflare.</p>
            <div className="audio-controls-container">
              <ReadSection text="Herramientas y Entorno IT: Windows, Linux, AnyDesk, TeamViewer, Ubuntu, VirtualBox, PowerShell, Bash, Cloudflare y gestión de dominios y DNS. Sistemas Operativos, asistencia remota, virtualización, comandos y gestión DNS." preferTTS={true} ariaLabel="Escuchar entorno" />
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: PERFIL PROFESIONAL */}
      <section className={`about-section ${theme}`}>
        <div className="about-integrated">
          <div className="about-header">
            <h2 id="about-box-title">Perfil Profesional & Competencias Técnicas</h2>
          </div>
          
          <p className="about-intro">
            Graduado como <strong>Técnico Analista de Sistemas</strong> en la{' '}
            <a
              className="graduation-link"
              href="https://www.linkedin.com/posts/gustavo-david-paniagua_gratitud-perseverancia-constancia-ugcPost-7476319635714351104-tEIb/"
              target="_blank"
              rel="noreferrer"
              aria-label="Ver título en LinkedIn"
              data-tooltip="Ver publicación en LinkedIn"
            >
              Universidad Nacional de José C. Paz (UNPAZ)
            </a>. Enfoque integral en Mantenimiento Informático, Asistencia Técnica y Soporte de Sistemas.
          </p>

          <div className="about-grid">
            <div className="about-card">
              <h3>Hardware & Mantenimiento</h3>
              <ul>
                <li>Diagnóstico y reparación integral de PC de escritorio y laptops.</li>
                <li>Mantenimiento preventivo, armado y limpieza de hardware.</li>
                <li>Reemplazo de componentes, almacenamiento y pasta térmica.</li>
              </ul>
            </div>

            <div className="about-card">
              <h3>Sistemas Operativos & Virtualización</h3>
              <ul>
                <li>Instalación y puesta a punto de Windows y Linux.</li>
                <li>Despliegue y pruebas en entornos virtuales con VirtualBox.</li>
                <li>Optimización de recursos y administración del sistema.</li>
              </ul>
            </div>

            <div className="about-card">
              <h3>Soporte Técnico Nivel 1 & Infraestructura</h3>
              <ul>
                <li>Asistencia presencial y soporte remoto en tiempo real (AnyDesk, TeamViewer).</li>
                <li>Gestión de dominios, configuración de registros DNS y SSL/TLS en Cloudflare.</li>
                <li>Redacción de guías de usuario y documentación técnica.</li>
              </ul>
            </div>
          </div>

          <p className="about-target">
            <strong>Objetivo Profesional:</strong> Sumarme a departamentos de tecnología como <em>Soporte Técnico IT Nivel 1</em>, o <em>Analista de Helpdesk</em>, aportando diagnóstico certero y rápida resolución de problemas operacionales.
          </p>

          <div className="about-speech">
            <ReadSection text={aboutText} preferTTS={true} ariaLabel="Escuchar perfil profesional" />
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;