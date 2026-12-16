import React, { useEffect, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faArrowTrendUp,
  faBars,
  faBell,
  faBriefcase,
  faCalendarDays,
  faChartLine,
  faChevronDown,
  faChevronRight,
  faCircleCheck,
  faEllipsis,
  faMagnifyingGlass,
  faPlus,
  faUserGroup,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const candidates = [
  { name: "María González", role: "Frontend Developer", company: "Lumen", initials: "MG", color: "lilac", status: "Nuevo", time: "hace 12 min", appliedAt: "Hoy · 10:42", score: "94%", experience: "5 años", location: "Ciudad de México", cv: "CV_Maria_Gonzalez.pdf", skills: ["React", "TypeScript", "CSS"] },
  { name: "Diego Ramírez", role: "Product Designer", company: "Nébula Studio", initials: "DR", color: "mint", status: "En revisión", time: "hace 38 min", appliedAt: "Hoy · 09:16", score: "89%", experience: "6 años", location: "Ciudad de México", cv: "CV_Diego_Ramirez.pdf", skills: ["Figma", "UX Research", "Prototyping"] },
  { name: "Valentina Cruz", role: "Analista de Datos", company: "Finvero", initials: "VC", color: "peach", status: "Entrevista", time: "hace 1 h", appliedAt: "Hoy · 08:54", score: "86%", experience: "4 años", location: "Remoto · México", cv: "CV_Valentina_Cruz.pdf", skills: ["SQL", "Python", "Looker"] },
  { name: "Andrés Torres", role: "Frontend Developer", company: "Lumen", initials: "AT", color: "blue", status: "En revisión", time: "hace 2 h", appliedAt: "Ayer · 17:20", score: "82%", experience: "3 años", location: "Guadalajara, Jalisco", cv: "CV_Andres_Torres.pdf", skills: ["React", "JavaScript", "Git"] },
  { name: "Lucía Herrera", role: "Product Designer", company: "Nébula Studio", initials: "LH", color: "rose", status: "Nuevo", time: "hace 3 h", appliedAt: "Ayer · 16:05", score: "79%", experience: "4 años", location: "Remoto · México", cv: "CV_Lucia_Herrera.pdf", skills: ["UI Design", "Figma", "Research"] },
  { name: "Sofía Morales", role: "Frontend Developer", company: "Lumen", initials: "SM", color: "rose", status: "En revisión", time: "hace 5 h", appliedAt: "Ayer · 13:48", score: "88%", experience: "4 años", location: "Monterrey, Nuevo León", cv: "CV_Sofia_Morales.pdf", skills: ["React", "Next.js", "Accessibility"] },
  { name: "Mateo Salas", role: "Product Designer", company: "Nébula Studio", initials: "MS", color: "blue", status: "Entrevista", time: "hace 6 h", appliedAt: "Ayer · 12:31", score: "92%", experience: "7 años", location: "Ciudad de México", cv: "CV_Mateo_Salas.pdf", skills: ["Figma", "Design Systems", "Research"] },
  { name: "Fernanda Ortiz", role: "Analista de Datos", company: "Finvero", initials: "FO", color: "lilac", status: "Nuevo", time: "hace 8 h", appliedAt: "Ayer · 10:17", score: "91%", experience: "5 años", location: "Puebla · Remoto", cv: "CV_Fernanda_Ortiz.pdf", skills: ["SQL", "Python", "Power BI"] },
];

const vacancies = [
  { title: "Frontend Developer", department: "Tecnología", location: "Remoto · México", applicants: 32, stage: "Activa", color: "purple", progress: 68, posted: "Publicado hace 8 días", employment: "Tiempo completo", salary: "$45,000–$65,000 MXN" },
  { title: "Product Designer", department: "Diseño de producto", location: "CDMX · Híbrido", applicants: 18, stage: "Activa", color: "green", progress: 44, posted: "Publicado hace 5 días", employment: "Tiempo completo", salary: "$38,000–$52,000 MXN" },
  { title: "Analista de Datos", department: "Finanzas", location: "Remoto · México", applicants: 12, stage: "Pausada", color: "orange", progress: 28, posted: "Publicado hace 12 días", employment: "Tiempo completo", salary: "$35,000–$48,000 MXN" },
];

const stages = ["Todos", "Nuevo", "En revisión", "Entrevista"];

function Icon({ icon, size = 16 }) {
  return <FontAwesomeIcon icon={icon} style={{ width: size, height: size }} aria-hidden="true" />;
}

function CandidateDashboard() {
  const [activeNav, setActiveNav] = useState("Resumen");
  const [stage, setStage] = useState("Todos");
  const [search, setSearch] = useState("");
  const [showVacancyForm, setShowVacancyForm] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [selectedVacancy, setSelectedVacancy] = useState(null);
  const [notice, setNotice] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  useEffect(() => {
    document.title = "Panel de talento | Amatia";
  }, []);
  const navItems = [
    { label: "Resumen", icon: faChartLine },
    { label: "Vacantes", icon: faBriefcase, count: "3" },
    { label: "Candidatos", icon: faUserGroup, count: "62" },
    { label: "Entrevistas", icon: faCalendarDays, count: "4" },
  ];

  const filteredCandidates = useMemo(() => candidates.filter((candidate) => {
    const matchesStage = stage === "Todos" || candidate.status === stage;
    const matchesSearch = `${candidate.name} ${candidate.role} ${candidate.company} ${candidate.skills.join(" ")}`.toLowerCase().includes(search.toLowerCase());
    const matchesNav = activeNav !== "Entrevistas" || candidate.status === "Entrevista";
    return matchesStage && matchesSearch && matchesNav;
  }), [activeNav, search, stage]);
  const vacancyCandidates = useMemo(() => selectedVacancy
    ? candidates.filter((candidate) => candidate.role === selectedVacancy.title)
    : [], [selectedVacancy]);
  const vacancyAverageMatch = vacancyCandidates.length
    ? Math.round(vacancyCandidates.reduce((total, candidate) => total + Number.parseInt(candidate.score, 10), 0) / vacancyCandidates.length)
    : 0;

  const pageTitle = activeNav === "Resumen" ? "Panel de talento" : activeNav;

  return (
    <div className="rh-app">
      {mobileMenu && <button className="rh-backdrop" onClick={() => setMobileMenu(false)} aria-label="Cerrar menú" />}
      <aside className={`rh-sidebar ${mobileMenu ? "rh-sidebar-open" : ""}`}>
        <a className="rh-brand" href="/rh/dashboard"><span className="rh-brand-icon"><FontAwesomeIcon icon={faBriefcase} /></span>amatia<span>.</span></a>
        <button className="rh-company-switch"><span className="rh-company-mark">L</span><span><strong>Lumen Studio</strong><small>Cuenta de empresa</small></span><Icon icon={faChevronDown} size={12} /></button>
        <div className="rh-nav-caption">ESPACIO DE TRABAJO</div>
        <nav className="rh-nav" aria-label="Navegación de recursos humanos">
          {navItems.map((item) => <button key={item.label} className={`rh-nav-link ${activeNav === item.label ? "active" : ""}`} onClick={() => { setActiveNav(item.label); setMobileMenu(false); }}>
            <Icon icon={item.icon} /><span>{item.label}</span>{item.count && <span className="rh-nav-count">{item.count}</span>}
          </button>)}
        </nav>
        <div className="rh-sidebar-bottom">
          <div className="rh-plan-card"><span className="rh-plan-icon"><FontAwesomeIcon icon={faArrowTrendUp} /></span><strong>Tu equipo va creciendo</strong><p>Hay nuevas herramientas para agilizar tu contratación.</p><button onClick={() => setNotice("Próximamente: más herramientas para tu equipo.")}>Conocer más <Icon icon={faArrowRight} size={11} /></button></div>
          <a className="rh-logout" href="/rh/login"><span>↗</span> Cerrar sesión</a>
        </div>
      </aside>

      <main className="rh-main">
        <header className="rh-topbar">
          <button className="rh-mobile-menu" onClick={() => setMobileMenu(true)} aria-label="Abrir menú"><Icon icon={faBars} size={19} /></button>
          <div className="rh-breadcrumb"><span>Amatia</span><Icon icon={faChevronRight} size={11} /><strong>{pageTitle}</strong></div>
          <div className="rh-top-actions">
            <label className="rh-search"><Icon icon={faMagnifyingGlass} size={14} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar candidato o vacante..." aria-label="Buscar candidatos o vacantes" /><kbd>⌘ K</kbd></label>
            <button className="rh-bell" aria-label="Notificaciones" onClick={() => setNotice("Tienes 4 entrevistas próximas.")}><Icon icon={faBell} size={16} /><i /></button>
            <span className="rh-top-divider" />
            <button className="rh-profile"><span className="rh-profile-avatar">AR</span><span><strong>Andrea Ruiz</strong><small>People & Culture</small></span><Icon icon={faChevronDown} size={11} /></button>
          </div>
        </header>

        <div className="rh-content">
          <section className="rh-welcome">
            <div className="rh-welcome-copy">
              <span className="rh-overline"><i /> ESPACIO DE TALENTO · LUMEN STUDIO</span>
              <h1>Hola, Andrea <span>✦</span></h1>
              <p>Este es el resumen de lo que pasa con tu equipo y tus vacantes hoy.</p>
            </div>
            <button className="rh-primary-btn" onClick={() => setShowVacancyForm(true)}><Icon icon={faPlus} size={14} /> Publicar vacante</button>
            <div className="rh-welcome-art" aria-hidden="true"><span /><span /><span /></div>
          </section>

          {notice && <div className="rh-notice" role="status"><Icon icon={faCircleCheck} size={14} />{notice}<button onClick={() => setNotice("")} aria-label="Cerrar aviso"><Icon icon={faXmark} size={13} /></button></div>}

          <section className="rh-section-heading">
            <div><h2>Tu equipo, en un vistazo</h2><p>Indicadores actualizados para ayudarte a tomar decisiones.</p></div>
            <button className="rh-period"><Icon icon={faCalendarDays} size={13} /> Últimos 30 días <Icon icon={faChevronDown} size={10} /></button>
          </section>

          <section className="rh-stats-grid" aria-label="Indicadores de reclutamiento">
            <article className="rh-stat-card"><div className="rh-stat-top"><span className="rh-stat-icon violet"><Icon icon={faBriefcase} size={15} /></span><span className="rh-stat-trend">+2 este mes</span></div><p>Vacantes activas</p><div className="rh-stat-value">12 <small>/ 15</small></div><div className="rh-stat-progress"><i style={{ width: "80%" }} /></div><small className="rh-stat-caption">Tu plan permite hasta 15 vacantes</small></article>
            <article className="rh-stat-card"><div className="rh-stat-top"><span className="rh-stat-icon blue"><Icon icon={faUserGroup} size={15} /></span><span className="rh-stat-trend">↗ 18.4%</span></div><p>Candidatos nuevos</p><div className="rh-stat-value">248</div><small className="rh-stat-caption">vs. 209 el mes pasado</small><div className="rh-stat-spark blue-spark"><i /><i /><i /><i /><i /><i /><i /></div></article>
            <article className="rh-stat-card"><div className="rh-stat-top"><span className="rh-stat-icon green"><Icon icon={faCalendarDays} size={15} /></span><span className="rh-stat-trend">Esta semana</span></div><p>Entrevistas agendadas</p><div className="rh-stat-value">18</div><small className="rh-stat-caption">4 necesitan confirmación</small><div className="rh-stat-calendar"><span>LU</span><span>MA</span><b>MI</b><span>JU</span><b>VI</b></div></article>
            <article className="rh-stat-card"><div className="rh-stat-top"><span className="rh-stat-icon orange"><Icon icon={faArrowTrendUp} size={15} /></span><span className="rh-stat-trend">↗ 6.2%</span></div><p>Tiempo para contratar</p><div className="rh-stat-value">21 <small>días</small></div><small className="rh-stat-caption">4 días menos que el promedio</small><div className="rh-stat-mini-line"><svg viewBox="0 0 120 30" preserveAspectRatio="none"><polyline points="0,24 18,19 36,23 54,11 72,16 91,8 108,11 120,3" /></svg></div></article>
          </section>

          <section className="rh-middle-grid">
            <article className="rh-panel rh-activity-card">
              <div className="rh-panel-head"><div><h2>Actividad de postulaciones</h2><p>Candidatos que aplicaron a tus vacantes</p></div><button className="rh-more" aria-label="Más opciones"><Icon icon={faEllipsis} size={17} /></button></div>
              <div className="rh-chart-legend"><strong>248</strong><span>postulaciones recibidas</span><i>+18.4%</i></div>
              <div className="rh-chart-wrap"><div className="rh-chart-y"><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span></div><svg className="rh-chart" viewBox="0 0 500 142" preserveAspectRatio="none" role="img" aria-label="Postulaciones semanales en aumento"><defs><linearGradient id="rhFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8154cb" stopOpacity=".22" /><stop offset="100%" stopColor="#8154cb" stopOpacity="0" /></linearGradient></defs>{[13,42,71,100,129].map((y) => <line key={y} x1="0" y1={y} x2="500" y2={y} className="rh-chart-grid" />)}<polygon points="0,129 0,102 70,88 140,94 210,59 280,72 350,42 420,52 500,17 500,129" fill="url(#rhFill)" /><polyline points="0,102 70,88 140,94 210,59 280,72 350,42 420,52 500,17" className="rh-chart-line" />{[[0,102],[70,88],[140,94],[210,59],[280,72],[350,42],[420,52],[500,17]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="3" className="rh-chart-dot" />)}</svg></div>
              <div className="rh-chart-x"><span>01 Jun</span><span>05 Jun</span><span>10 Jun</span><span>15 Jun</span><span>20 Jun</span><span>25 Jun</span><span>30 Jun</span></div>
            </article>
            <article className="rh-panel rh-pipeline-card">
              <div className="rh-panel-head"><div><h2>Pipeline de selección</h2><p>Estado de tus candidatos</p></div><button className="rh-more" aria-label="Opciones de pipeline"><Icon icon={faEllipsis} size={17} /></button></div>
              <div className="rh-pipeline-total"><strong>62</strong><span>candidatos en proceso</span></div>
              <div className="rh-pipeline-list">
                {[["Nuevos", 24, "lilac"], ["En revisión", 18, "blue"], ["Entrevistas", 12, "green"], ["Oferta", 8, "orange"]].map(([label, count, color]) => <div className="rh-pipeline-row" key={label}><span className={`rh-pipeline-dot ${color}`} /><span>{label}</span><strong>{count}</strong><div><i className={color} style={{ width: `${Number(count) * 2.4}%` }} /></div></div>)}
              </div>
              <button className="rh-inline-link" onClick={() => setActiveNav("Candidatos")}>Ver todos los candidatos <Icon icon={faArrowRight} size={11} /></button>
            </article>
          </section>

          <section className="rh-lower-grid">
            <article className="rh-panel rh-vacancy-panel">
              <div className="rh-panel-head"><div><h2>Vacantes recientes</h2><p>Rendimiento de tus publicaciones</p></div><button className="rh-inline-link" onClick={() => setActiveNav("Vacantes")}>Ver vacantes <Icon icon={faArrowRight} size={11} /></button></div>
              <div className="rh-vacancy-list">{vacancies.map((vacancy) => <div className="rh-vacancy-row" key={vacancy.title}><span className={`rh-vacancy-icon ${vacancy.color}`}><Icon icon={faBriefcase} size={14} /></span><div className="rh-vacancy-info"><button className="rh-vacancy-title" onClick={() => setSelectedVacancy(vacancy)}>{vacancy.title}</button><small>{vacancy.department} · {vacancy.location}</small><div className="rh-vacancy-progress"><i style={{ width: `${vacancy.progress}%` }} /></div></div><button className="rh-vacancy-applicants" onClick={() => setSelectedVacancy(vacancy)} aria-label={`Ver ${vacancy.applicants} postulaciones de ${vacancy.title}`}><strong>{vacancy.applicants}</strong><small>postulaciones</small></button><span className={`rh-stage-tag ${vacancy.stage === "Pausada" ? "paused" : ""}`}><i />{vacancy.stage}</span><button className="rh-more" aria-label={`Opciones de ${vacancy.title}`} onClick={() => setSelectedVacancy(vacancy)}><Icon icon={faEllipsis} size={16} /></button></div>)}</div>
            </article>

            <article className="rh-panel rh-candidate-panel">
              <div className="rh-panel-head"><div><h2>Candidatos recientes</h2><p>Encuentra a tu próximo gran talento</p></div><button className="rh-more" aria-label="Opciones de candidatos"><Icon icon={faEllipsis} size={17} /></button></div>
              <div className="rh-candidate-filters">{stages.map((item) => <button key={item} className={stage === item ? "selected" : ""} onClick={() => setStage(item)}>{item}</button>)}</div>
              <div className="rh-candidate-list">{filteredCandidates.length ? filteredCandidates.slice(0, 4).map((candidate) => <button className="rh-candidate-row" key={candidate.name} onClick={() => setSelectedCandidate(candidate)}><span className={`rh-candidate-avatar ${candidate.color}`}>{candidate.initials}</span><span className="rh-candidate-info"><strong>{candidate.name}</strong><small>{candidate.role} · {candidate.company}</small></span><span className="rh-match">{candidate.score}<small>match</small></span><Icon icon={faChevronRight} size={11} /></button>) : <p className="rh-no-results">No hay candidatos para este filtro.</p>}</div>
            </article>
          </section>

          <footer className="rh-footer"><span>© 2025 Amatia · Espacio de Recursos Humanos</span><span><i /> Todos los sistemas operativos</span><a href="/acceso">Ayuda y soporte</a></footer>
        </div>
      </main>

      {showVacancyForm && <div className="rh-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowVacancyForm(false); }}><section className="rh-modal" role="dialog" aria-modal="true" aria-labelledby="rh-vacancy-title"><button className="rh-modal-close" onClick={() => setShowVacancyForm(false)} aria-label="Cerrar"><Icon icon={faXmark} /></button><span className="rh-modal-kicker">LUMEN STUDIO · NUEVA PUBLICACIÓN</span><h2 id="rh-vacancy-title">Publica una vacante</h2><p>Cuéntanos a quién buscas. Puedes completar el resto después.</p><form onSubmit={(event) => { event.preventDefault(); setShowVacancyForm(false); setNotice("Tu vacante quedó guardada como borrador en esta demo."); }}><label>Título del puesto<input required placeholder="Ej. Diseñador/a de producto" /></label><label>Área<select defaultValue=""><option value="" disabled>Selecciona un área</option><option>Tecnología</option><option>Diseño</option><option>Marketing</option><option>Datos</option></select></label><div className="rh-modal-actions"><button type="button" className="rh-secondary-btn" onClick={() => setShowVacancyForm(false)}>Cancelar</button><button type="submit" className="rh-primary-btn">Guardar borrador <Icon icon={faArrowRight} size={12} /></button></div></form><small>Prototipo UI: la vacante no se publica en un servidor.</small></section></div>}

      {selectedVacancy && <div className="rh-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedVacancy(null); }}><section className="rh-modal rh-applications-modal" role="dialog" aria-modal="true" aria-labelledby="rh-applications-title"><button className="rh-modal-close" onClick={() => setSelectedVacancy(null)} aria-label="Cerrar"><Icon icon={faXmark} /></button><span className="rh-modal-kicker">LUMEN STUDIO · {selectedVacancy.department.toUpperCase()}</span><h2 id="rh-applications-title">Postulaciones · {selectedVacancy.title}</h2><p>{selectedVacancy.location} · {selectedVacancy.employment} · {selectedVacancy.salary}</p><div className="rh-application-stats"><div><strong>{selectedVacancy.applicants}</strong><span>Postulaciones</span></div><div><strong>{vacancyCandidates.filter((candidate) => candidate.status === "Nuevo").length}</strong><span>Nuevos perfiles</span></div><div><strong>{vacancyAverageMatch}%</strong><span>Match promedio</span></div><div><strong>{selectedVacancy.posted.replace("Publicado ", "")}</strong><span>Publicación</span></div></div><div className="rh-applications-heading"><div><strong>Candidatos postulados</strong><span>Mostrando {vacancyCandidates.length} perfiles recientes de {selectedVacancy.applicants}</span></div><button className="rh-secondary-btn" onClick={() => { setSearch(selectedVacancy.title); setStage("Todos"); setActiveNav("Candidatos"); setSelectedVacancy(null); }}>Ver todos <Icon icon={faArrowRight} size={11} /></button></div><div className="rh-applicant-list">{vacancyCandidates.map((candidate) => <button className="rh-applicant-row" key={candidate.name} onClick={() => { setSelectedVacancy(null); setSelectedCandidate(candidate); }}><span className={`rh-candidate-avatar ${candidate.color}`}>{candidate.initials}</span><span className="rh-applicant-main"><strong>{candidate.name}</strong><small>{candidate.experience} experiencia · {candidate.location}</small><span className="rh-applicant-skills">{candidate.skills.map((skill) => <i key={skill}>{skill}</i>)}</span></span><span className="rh-applicant-meta"><b>{candidate.score}<small>match</small></b><span>{candidate.appliedAt}</span><i className={`rh-applicant-status status-${candidate.status.toLowerCase().replace(" ", "-")}`}>{candidate.status}</i></span><Icon icon={faChevronRight} size={12} /></button>)}</div><small>Datos de demostración. Las postulaciones reales se conectarán al backend.</small></section></div>}

      {selectedCandidate && <div className="rh-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedCandidate(null); }}><section className="rh-modal rh-candidate-modal" role="dialog" aria-modal="true" aria-labelledby="rh-candidate-title"><button className="rh-modal-close" onClick={() => setSelectedCandidate(null)} aria-label="Cerrar"><Icon icon={faXmark} /></button><span className={`rh-candidate-avatar ${selectedCandidate.color}`}>{selectedCandidate.initials}</span><span className="rh-modal-kicker">PERFIL DE CANDIDATO · {selectedCandidate.score} MATCH</span><h2 id="rh-candidate-title">{selectedCandidate.name}</h2><p>{selectedCandidate.role} · {selectedCandidate.company}</p><div className="rh-candidate-facts"><span><b>Experiencia</b>{selectedCandidate.experience}</span><span><b>Ubicación</b>{selectedCandidate.location}</span><span><b>Postulación</b>{selectedCandidate.appliedAt}</span><span><b>Estado</b>{selectedCandidate.status}</span></div><div className="rh-profile-skills">{selectedCandidate.skills.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="rh-cv-preview"><Icon icon={faBriefcase} size={14} /><span><b>CV adjunto</b><small>{selectedCandidate.cv}</small></span><button onClick={() => { setSelectedCandidate(null); setNotice(`Vista previa de ${selectedCandidate.cv} disponible al conectar el backend.`); }}>Ver CV</button></div><div className="rh-modal-actions"><button className="rh-secondary-btn" onClick={() => setSelectedCandidate(null)}>Cerrar</button><button className="rh-primary-btn" onClick={() => { setSelectedCandidate(null); setNotice(`Se abrió el perfil de ${selectedCandidate.name} en esta demo.`); }}>Ver perfil completo <Icon icon={faArrowRight} size={12} /></button></div><small>Datos de ejemplo para vista previa.</small></section></div>}
    </div>
  );
}

export default CandidateDashboard;
