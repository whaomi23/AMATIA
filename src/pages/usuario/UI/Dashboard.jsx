import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullhorn, faChartLine, faCode, faPalette } from "@fortawesome/free-solid-svg-icons";

const iconPaths = {
  home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5-5 5 5M12 5v12" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z" /></>,
  filter: <><path d="M4 7h16M7 12h10M10 17h4" /></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></>,
};

function Icon({ name, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

const categoryIcons = {
  Diseño: faPalette,
  Tecnología: faCode,
  Marketing: faBullhorn,
  Datos: faChartLine,
};

function VacancyIcon({ job, small = false }) {
  return <span className={`vacancy-icon vacancy-icon-${job.accent} ${small ? "vacancy-icon-small" : ""}`} aria-hidden="true"><FontAwesomeIcon icon={categoryIcons[job.category] ?? faCode} /></span>;
}

const jobs = [
  { id: "product-designer", role: "Diseñador/a de Producto", company: "Nébula Studio", initials: "N", logo: "nebula", accent: "violet", location: "Ciudad de México", mode: "Híbrido", type: "Tiempo completo", salary: "$38,000 – $52,000", posted: "Hace 2 h", category: "Diseño", tags: ["Figma", "Design systems", "UX research"], featured: true, description: "Diseña experiencias digitales de principio a fin junto a un equipo de producto cercano y multidisciplinario." },
  { id: "frontend-react", role: "Frontend Developer (React)", company: "Lumen", initials: "L", logo: "lumen", accent: "green", location: "Remoto · México", mode: "Remoto", type: "Tiempo completo", salary: "$45,000 – $65,000", posted: "Hace 4 h", category: "Tecnología", tags: ["React", "TypeScript", "CSS"], featured: true, description: "Construye interfaces accesibles y rápidas para productos que ya utilizan miles de personas." },
  { id: "brand-strategist", role: "Estratega de Marca", company: "Casa Marea", initials: "M", logo: "marea", accent: "coral", location: "Guadalajara, Jal.", mode: "Híbrido", type: "Tiempo completo", salary: "$30,000 – $42,000", posted: "Hace 6 h", category: "Marketing", tags: ["Branding", "Contenido", "Estrategia"], featured: false, description: "Ayuda a marcas con propósito a encontrar una voz auténtica y conectar con nuevas audiencias." },
  { id: "data-analyst", role: "Analista de Datos", company: "Finvero", initials: "F", logo: "finvero", accent: "green", location: "Remoto · México", mode: "Remoto", type: "Tiempo completo", salary: "$35,000 – $48,000", posted: "Hace 8 h", category: "Datos", tags: ["SQL", "Python", "Looker"], featured: false, description: "Convierte datos complejos en decisiones claras para mejorar productos y experiencias financieras." },
  { id: "ux-researcher", role: "UX Researcher", company: "Nébula Studio", initials: "N", logo: "nebula", accent: "violet", location: "Ciudad de México", mode: "Híbrido", type: "Medio tiempo", salary: "$25,000 – $34,000", posted: "Ayer", category: "Diseño", tags: ["Entrevistas", "Research", "Usability"], featured: false, description: "Investiga necesidades reales y comparte hallazgos que guíen mejores decisiones de diseño." },
  { id: "fullstack", role: "Desarrollador/a Full Stack", company: "Surco", initials: "S", logo: "surco", accent: "coral", location: "Monterrey, N.L.", mode: "Presencial", type: "Tiempo completo", salary: "$42,000 – $58,000", posted: "Ayer", category: "Tecnología", tags: ["Node.js", "React", "PostgreSQL"], featured: true, description: "Forma parte de un equipo pequeño y construye herramientas que simplifican el trabajo de negocios locales." },
];

const categories = ["Todas", "Tecnología", "Diseño", "Marketing", "Datos"];

function Sidebar({ active, setActive, applicationsCount, savedCount }) {
  const links = [
    { name: "Descubrir vacantes", icon: "search", badge: null },
    { name: "Mis postulaciones", icon: "file", badge: applicationsCount || null },
    { name: "Guardadas", icon: "heart", badge: savedCount || null },
  ];
  return (
    <aside className="candidate-sidebar">
      <a className="candidate-brand" href="#" onClick={(event) => { event.preventDefault(); setActive("Descubrir vacantes"); }}>
        <span className="candidate-brand-mark"><Icon name="spark" size={16} /></span><span>amatia<span>.</span></span>
      </a>
      <div className="candidate-workspace"><span className="candidate-avatar">MG</span><span><strong>María González</strong><small>Tu espacio personal</small></span><span className="workspace-dots">···</span></div>
      <p className="candidate-nav-label">TU ESPACIO</p>
      <nav className="candidate-nav" aria-label="Navegación principal">
        {links.map((link) => <button key={link.name} className={`candidate-nav-link ${active === link.name ? "selected" : ""}`} onClick={() => setActive(link.name)}>
          <Icon name={link.icon} size={17} /><span>{link.name}</span>{link.badge && <span className="candidate-nav-badge">{link.badge}</span>}
        </button>)}
      </nav>
      <div className="candidate-side-bottom">
        <div className="candidate-side-note"><span className="note-spark"><Icon name="spark" size={15} /></span><strong>Cada oportunidad es única</strong><p>Tu CV se comparte solo con la empresa a la que postulas.</p></div>
        <button className="candidate-nav-link side-logout"><Icon name="logout" size={17} /><span>Cerrar sesión</span></button>
      </div>
    </aside>
  );
}

function JobCard({ job, saved, applied, application, onSave, onApply }) {
  return (
    <article className={`job-card job-accent-${job.accent} ${job.featured ? "job-featured" : ""}`}>
      <div className="job-card-top">
        <VacancyIcon job={job} />
        <div className="job-company"><strong>{job.company}</strong>{job.featured && <span className="verified-mark" title="Empresa verificada"><Icon name="check" size={10} /></span>}<small>{job.posted}</small></div>
        <button className={`save-job ${saved ? "is-saved" : ""}`} onClick={onSave} aria-label={saved ? `Quitar ${job.role} de guardadas` : `Guardar ${job.role}`} aria-pressed={saved}><Icon name="heart" size={17} /></button>
      </div>
      <div className="job-title-row"><h2>{job.role}</h2>{job.featured && <span className="job-featured-label">Destacada</span>}</div>
      <p className="job-description">{job.description}</p>
      <div className="job-facts"><span><Icon name="pin" size={14} />{job.location}</span><span><span className="fact-dot" />{job.mode}</span><span><Icon name="clock" size={14} />{job.type}</span></div>
      <div className="job-tags">{job.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <div className="job-card-bottom"><div><strong>{job.salary}</strong><small>MXN · salario mensual</small></div>
        {applied ? <button className="applied-button argon-btn argon-btn-success argon-btn-sm" disabled><Icon name="check" size={15} />Postulada</button> : <button className="apply-button argon-btn argon-btn-primary" onClick={onApply}>Postularme <Icon name="chevron" size={15} /></button>}
      </div>
      {application && <div className="application-receipt"><Icon name="file" size={13} /><span>CV enviado para esta vacante: <strong>{application.fileName}</strong></span></div>}
    </article>
  );
}

function ApplicationModal({ job, onClose, onSubmit }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const acceptFile = (selectedFile) => {
    if (!selectedFile) return;
    const extension = selectedFile.name.split(".").pop()?.toLowerCase();
    if (!["pdf", "doc", "docx"].includes(extension)) {
      setFile(null);
      setError("Usa un archivo PDF, DOC o DOCX.");
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setFile(null);
      setError("El archivo supera el límite de 10 MB.");
      return;
    }
    setError("");
    setFile(selectedFile);
  };

  return (
    <div className="application-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="application-dialog" role="dialog" aria-modal="true" aria-labelledby="apply-title">
        <button className="dialog-close" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={18} /></button>
        <div className="dialog-eyebrow"><VacancyIcon job={job} small /><span>{job.company} <i>·</i> {job.location}</span></div>
        <h2 id="apply-title">Postúlate a esta vacante</h2>
        <p className="dialog-job-title">{job.role}</p>
        <div className="cv-privacy-note"><span><Icon name="spark" size={16} /></span><p><strong>Un CV distinto para cada oportunidad.</strong><br />Este archivo se adjuntará únicamente a tu postulación para <b>{job.company}</b>. No reutilizamos automáticamente tu CV de otras solicitudes.</p></div>
        <label className={`cv-upload-zone ${file ? "has-file" : ""} ${dragOver ? "is-dragging" : ""}`} htmlFor="vacancy-cv" onDragOver={(event) => { event.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={(event) => { event.preventDefault(); setDragOver(false); acceptFile(event.dataTransfer.files?.[0]); }}>
          <span className="upload-icon"><Icon name={file ? "check" : "upload"} size={19} /></span>
          <strong>{file ? file.name : "Adjunta el CV para esta vacante"}</strong>
          <small>{file ? `${(file.size / (1024 * 1024)).toFixed(2)} MB · Solo para ${job.company}` : "Arrastra aquí o explora tus archivos · PDF, DOC o DOCX (máx. 10 MB)"}</small>
          <span className="browse-button argon-btn argon-btn-neutral argon-btn-sm">{file ? "Cambiar archivo" : "Elegir archivo"}</span>
          <input id="vacancy-cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => acceptFile(event.target.files?.[0])} />
        </label>
        {error && <p className="upload-error" role="alert">{error}</p>}
        <div className="dialog-actions"><button className="dialog-cancel argon-btn argon-btn-neutral argon-btn-sm" onClick={onClose}>Ahora no</button><button className="dialog-submit argon-btn argon-btn-primary" onClick={() => file ? onSubmit(file) : setError("Adjunta un CV para poder postularte.")}>Enviar postulación <Icon name="arrow" size={15} /></button></div>
        <p className="demo-caption">Demo de interfaz: el archivo no se envía a ningún servidor.</p>
      </section>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("Descubrir vacantes");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todas");
  const [saved, setSaved] = useState([]);
  const [applications, setApplications] = useState({});
  const [selectedJob, setSelectedJob] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeApplication = useCallback(() => setSelectedJob(null), []);

  const visibleJobs = useMemo(() => jobs.filter((job) => {
    const matchesSearch = `${job.role} ${job.company} ${job.location} ${job.tags.join(" ")}`.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "Todas" || job.category === category;
    const matchesSaved = active !== "Guardadas" || saved.includes(job.id);
    return matchesSearch && matchesCategory && matchesSaved;
  }), [active, category, saved, search]);

  const heading = active === "Mis postulaciones" ? "Mis postulaciones" : active === "Guardadas" ? "Vacantes guardadas" : "Encuentra algo que te mueva";
  const subtitle = active === "Mis postulaciones"
    ? "Cada solicitud tiene su propio CV. Así sabes exactamente qué compartiste."
    : active === "Guardadas"
      ? "Tus oportunidades favoritas, listas para cuando tú lo estés."
      : "Oportunidades reales para tu siguiente gran paso. Postúlate con un CV pensado para cada una.";

  const submitApplication = (file) => {
    setApplications((current) => ({ ...current, [selectedJob.id]: { fileName: file.name, size: file.size } }));
    setSelectedJob(null);
    setActive("Mis postulaciones");
  };

  const jobsForPage = active === "Mis postulaciones"
    ? visibleJobs.filter((job) => applications[job.id])
    : visibleJobs;

  return (
    <div className="candidate-app">
      {mobileMenuOpen && <button className="candidate-backdrop" onClick={() => setMobileMenuOpen(false)} aria-label="Cerrar menú" />}
      <div className={`candidate-sidebar-wrap ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <Sidebar active={active} setActive={(page) => { setActive(page); setMobileMenuOpen(false); }} applicationsCount={Object.keys(applications).length} savedCount={saved.length} />
      </div>
      <main className="candidate-main">
        <header className="candidate-topbar">
          <button className="mobile-nav-button" onClick={() => setMobileMenuOpen(true)} aria-label="Abrir menú"><span /><span /><span /></button>
          <div className="candidate-breadcrumb"><span>Mi espacio</span><Icon name="chevron" size={14} /><strong>{active}</strong></div>
          <div className="candidate-top-actions">
            <label className="candidate-search"><Icon name="search" size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Puesto, empresa o habilidad..." aria-label="Buscar vacantes" /><kbd>⌘ K</kbd></label>
            <button className="candidate-bell" aria-label="Notificaciones"><Icon name="bell" size={18} /><i /></button>
            <span className="candidate-separator" />
            <a className="candidate-profile" href="/acceso"><span className="candidate-avatar">MG</span><span><strong>Mi cuenta</strong><small>Iniciar sesión o registrarme</small></span><span className="profile-caret">⌄</span></a>
          </div>
        </header>

        <div className="candidate-content">
          <section className="candidate-welcome">
            <div className="welcome-copy">
              <span className="welcome-kicker"><span className="welcome-spark"><Icon name="spark" size={13} /></span> UN ESPACIO PARA TU SIGUIENTE PASO</span>
              <h1>{heading}</h1>
              <p>{subtitle}</p>
              <div className="welcome-actions">
                <button className="welcome-cta" onClick={() => document.getElementById("vacancy-results")?.scrollIntoView({ behavior: "smooth", block: "start" })}>Explorar vacantes <Icon name="arrow" size={15} /></button>
                <div className="welcome-proof"><span><Icon name="check" size={13} /></span>Un CV distinto para cada postulación</div>
              </div>
            </div>
            <div className="welcome-art" aria-hidden="true"><div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" /><div className="art-star"><Icon name="spark" size={32} /></div><div className="art-card art-card-back" /><div className="art-card art-card-front"><span /><i /><i /><i /></div></div>
            <span className="welcome-glow" />
          </section>

          <section className="category-discovery" aria-label="Explorar vacantes por categoría">
            <div className="job-filters">
              <div className="filter-toolbar-head">
                <span className="filter-toolbar-title"><span className="filter-toolbar-icon"><Icon name="filter" size={15} /></span><span><strong>Filtrar por categoría</strong><small>Encuentra el área ideal para ti</small></span></span>
                {(category !== "Todas" || search.trim()) && <button className="advanced-filter" onClick={() => { setCategory("Todas"); setSearch(""); }}><Icon name="close" size={14} />Limpiar filtros</button>}
              </div>
              <div className="filter-chip-list" role="group" aria-label="Filtrar por categoría">
                {categories.map((item) => {
                  const count = item === "Todas" ? jobs.length : jobs.filter((job) => job.category === item).length;
                  return <button key={item} data-category={item} aria-pressed={category === item} className={`filter-chip ${category === item ? "chip-active" : ""}`} onClick={() => setCategory(item)}>
                    <span className="filter-chip-icon">{item === "Todas" ? <Icon name="spark" size={15} /> : <FontAwesomeIcon icon={categoryIcons[item]} />}</span>
                    <span className="filter-chip-label">{item}</span>
                    <span className="filter-chip-count">{count}</span>
                  </button>;
                })}
              </div>
            </div>
          </section>

          <section className="vacancy-listing" id="vacancy-results">
            <div className="listing-heading">
              <div><div className="listing-eyebrow"><span className="listing-dot" />OPORTUNIDADES PARA TI</div><h2>{active === "Mis postulaciones" ? "Solicitudes enviadas" : active === "Guardadas" ? "Tus guardadas" : "Vacantes que podrían gustarte"} <span>{jobsForPage.length}</span></h2></div>
              <button className="sort-button"><Icon name="filter" size={15} /> Más recientes <span>⌄</span></button>
            </div>

            {jobsForPage.length > 0 ? <section className="jobs-grid" aria-label="Lista de vacantes">
              {jobsForPage.map((job) => <JobCard key={job.id} job={job} saved={saved.includes(job.id)} applied={Boolean(applications[job.id])} application={applications[job.id]} onSave={() => setSaved((current) => current.includes(job.id) ? current.filter((id) => id !== job.id) : [...current, job.id])} onApply={() => setSelectedJob(job)} />)}
            </section> : <section className="jobs-empty"><span><Icon name={active === "Mis postulaciones" ? "file" : "search"} size={22} /></span><h3>{active === "Mis postulaciones" ? "Todavía no has enviado postulaciones" : "No encontramos vacantes con esos filtros"}</h3><p>{active === "Mis postulaciones" ? "Cuando encuentres una oportunidad para ti, podrás adjuntar un CV único para esa empresa." : "Prueba con otra búsqueda o categoría para descubrir más oportunidades."}</p><button className="argon-btn argon-btn-primary argon-btn-sm" onClick={() => { setActive("Descubrir vacantes"); setCategory("Todas"); setSearch(""); }}>Explorar vacantes</button></section>}
          </section>

          <footer className="candidate-footer"><span>© 2025 Amatia</span><span><i />Tu información siempre bajo tu control</span><a href="#" onClick={(event) => event.preventDefault()}>Privacidad y ayuda</a></footer>
        </div>
      </main>
      {selectedJob && <ApplicationModal key={selectedJob.id} job={selectedJob} onClose={closeApplication} onSubmit={submitApplication} />}
    </div>
  );
}

export default App;
