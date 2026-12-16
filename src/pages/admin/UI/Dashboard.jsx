import React, { useEffect, useMemo, useState } from "react";

const icons = {
  grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  users: <><circle cx="9" cy="8" r="3.2" /><path d="M3.3 19.5v-1.2a5.7 5.7 0 0 1 11.4 0v1.2z" /><path d="M15.2 5.2a3.2 3.2 0 0 1 0 6.1M16.3 14.1a5.5 5.5 0 0 1 4.4 5.4" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12h18M10 12v2h4v-2" /></>,
  file: <><path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5a1.5 1.5 0 0 1 1-1.5Z" /><path d="M14 3.8V8h4M9 12h6M9 16h6" /></>,
  building: <><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3" /></>,
  chart: <><path d="M4 19.5V5M4 19.5h16" /><path d="m7 15 3.5-4 3 2 5-6" /><path d="M15.5 7H19v3.5" /></>,
  settings: <><circle cx="12" cy="12" r="3.2" /><path d="M12 2.8v2M12 19.2v2M4.4 4.4l1.4 1.4m12.4 12.4 1.4 1.4M2.8 12h2m14.4 0h2M4.4 19.6l1.4-1.4M18.2 5.8l1.4-1.4" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></>,
  bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-2.5 7-2.5 9h17C20.5 16 18 16 18 9ZM10 21h4" /></>,
  arrow: <><path d="M7 17 17 7M8 7h9v9" /></>,
  chevron: <path d="m9 5 7 7-7 7" />,
  dots: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  download: <><path d="M12 3.5v11m0 0 4-4m-4 4-4-4M4 17v3.5h16V17" /></>,
  filter: <><path d="M3.5 6h17M6.5 12h11M9.5 18h5" /><circle cx="8" cy="6" r="1.5" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="1.5" fill="currentColor" stroke="none" /><circle cx="12" cy="18" r="1.5" fill="currentColor" stroke="none" /></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z" /></>,
  logout: <><path d="M10 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H10M14 8l4 4-4 4M18 12H9" /></>,
  code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
  design: <><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.7 1.7 0 0 1 1.2-2.9h1.4A3.8 3.8 0 0 0 21 10.9 8.9 8.9 0 0 0 12 3Z" /><circle cx="7.5" cy="11" r=".8" /><circle cx="10" cy="7.5" r=".8" /><circle cx="15" cy="8" r=".8" /></>,
  adminUser: <><circle cx="10" cy="8" r="3" /><path d="M4.5 19v-1a5.5 5.5 0 0 1 9.4-3.9" /><path d="m17 12 4 1.5v3c0 2-1.5 3.5-4 4.5-2.5-1-4-2.5-4-4.5v-3L17 12Z" /></>,
  recruiterUser: <><circle cx="11" cy="7" r="3" /><path d="M4 20v-1a7 7 0 0 1 14 0v1H4Z" /><path d="m11 12-1.4 2 1.4 4 1.4-4L11 12Z" /></>,
  candidateUser: <><circle cx="12" cy="7.5" r="3.5" /><path d="M4 20v-1.5a8 8 0 0 1 16 0V20H4Z" /></>,
};

function Icon({ name, size = 18, className = "" }) {
  return (
    <svg
      className={`nucleo-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name] || icons.spark}
    </svg>
  );
}

const navigation = [
  { section: "MENÚ PRINCIPAL", links: [["Inicio", "grid"], ["Usuarios", "users"], ["Vacantes", "briefcase"], ["Postulaciones", "file"], ["Empresas", "building"]] },
  { section: "GESTIÓN", links: [["Reportes", "chart"], ["Configuración", "settings"]] },
];

const metricData = [
  { label: "Usuarios activos", value: "1,286", change: "+12.8%", note: "vs. mes anterior", icon: "users", tone: "violet", bars: [30, 45, 37, 58, 49, 72, 64, 86] },
  { label: "Postulaciones", value: "324", change: "+8.2%", note: "vs. mes anterior", icon: "file", tone: "blue", bars: [35, 42, 34, 62, 54, 72, 68, 89] },
  { label: "Vacantes activas", value: "57", change: "+4.6%", note: "vs. mes anterior", icon: "briefcase", tone: "green", bars: [28, 48, 41, 55, 51, 70, 63, 84] },
  { label: "Empresas", value: "23", change: "+2.1%", note: "vs. mes anterior", icon: "building", tone: "orange", bars: [32, 38, 35, 56, 49, 65, 60, 80] },
];

const applications = [
  { name: "María González", role: "Desarrolladora Full Stack", time: "Hace 12 min", initials: "MG", color: "lavender", illustration: "/images/talent-role.png", status: "En revisión" },
  { name: "Juan Pérez", role: "Product Designer", time: "Hace 38 min", initials: "JP", color: "blue", illustration: "/images/rh-role.png", status: "Preselección" },
  { name: "Camila López", role: "UX Researcher", time: "Hace 1 h", initials: "CL", color: "peach", illustration: "/images/admin-role.png", status: "Entrevista" },
  { name: "Ana Martínez", role: "Data Analyst", time: "Hace 2 h", initials: "AM", color: "mint", illustration: "/images/application-avatar.png", status: "En revisión" },
];

const vacancies = [
  { title: "Desarrollador Full Stack", department: "Tecnología", count: 124, color: "purple", icon: "code" },
  { title: "Product Designer", department: "Diseño", count: 86, color: "blue", icon: "design" },
  { title: "UX / UI Designer", department: "Diseño", count: 76, color: "pink", icon: "design" },
  { title: "Project Manager", department: "Operaciones", count: 65, color: "orange", icon: "chart" },
];

const accountTypes = [
  { key: "admin", label: "Administradores", count: 12, icon: "adminUser", illustration: "/images/admin-role.png", tone: "admin", pieColor: "#cbb7eb", sideColor: "#9077b6" },
  { key: "rh", label: "Recursos Humanos", count: 148, icon: "recruiterUser", illustration: "/images/rh-role.png", tone: "rh", pieColor: "#b8ddf4", sideColor: "#7fa7c5" },
  { key: "talent", label: "Usuarios", count: 1126, icon: "candidateUser", illustration: "/images/talent-role.png", tone: "talent", pieColor: "#ffe0bd", sideColor: "#c79d75" },
];

const recentAccounts = [
  { name: "Andrea Ruiz", email: "andrea@amatia.mx", type: "Administradora", typeKey: "admin", initials: "AR", tone: "admin" },
  { name: "Lumen Studio", email: "talento@lumen.mx", type: "Recursos Humanos", typeKey: "rh", initials: "LS", tone: "rh" },
  { name: "María González", email: "maria.g@email.com", type: "Usuario", typeKey: "talent", initials: "MG", tone: "talent" },
  { name: "Nébula Studio", email: "rh@nebula.mx", type: "Recursos Humanos", typeKey: "rh", initials: "NS", tone: "rh" },
  { name: "Diego Ramírez", email: "diego.r@email.com", type: "Usuario", typeKey: "talent", initials: "DR", tone: "talent" },
];

function Sidebar({ activePage, setActivePage, open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="Cerrar menú" />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setActivePage("Inicio"); }}>
          <span className="brand-mark"><span /></span>
          <span className="brand-name">AMATIA</span>
        </a>
        <div className="workspace-switcher">
          <span className="workspace-avatar">A</span>
          <span className="workspace-copy"><strong>AMATIA</strong><small>Panel administrativo</small></span>
          <Icon name="chevron" size={15} className="workspace-chevron" />
        </div>
        <nav className="nav-list" aria-label="Navegación principal">
          {navigation.map((group) => (
            <div className="nav-group" key={group.section}>
              <p className="nav-heading">{group.section}</p>
              {group.links.map(([label, icon]) => (
                <button key={label} className={`nav-link ${activePage === label ? "active" : ""}`} onClick={() => { setActivePage(label); onClose(); }}>
                  <Icon name={icon} size={17} /><span>{label}</span>
                  {label === "Postulaciones" && <span className="nav-count">8</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <a className="nav-link logout-link" href="/admin/login"><Icon name="logout" size={17} /><span>Cerrar sesión</span></a>
        </div>
      </aside>
    </>
  );
}

function Sparkline({ bars }) {
  return <div className="sparkline" aria-hidden="true">{bars.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div>;
}

function MetricCard({ item }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span className={`metric-icon ${item.tone}`}><Icon name={item.icon} size={17} /></span>
        <button className="icon-button subtle-button" aria-label={`Más opciones para ${item.label}`}><Icon name="dots" size={17} /></button>
      </div>
      <p className="metric-label">{item.label}</p>
      <div className="metric-value-row"><strong>{item.value}</strong><Sparkline bars={item.bars} /></div>
      <p className="metric-change"><span>↗ {item.change}</span> <span className="muted">{item.note}</span></p>
    </article>
  );
}

function Pie3DChart({ totalAccounts }) {
  const chart = { cx: 110, cy: 58, rx: 86, ry: 42, depth: 17 };
  const point = (angle, offsetY = 0) => {
    const radians = (angle * Math.PI) / 180;
    return {
      x: chart.cx + chart.rx * Math.cos(radians),
      y: chart.cy + chart.ry * Math.sin(radians) + offsetY,
    };
  };
  let nextAngle = -1;
  const slices = accountTypes.map((account) => {
    const startAngle = nextAngle;
    const endAngle = startAngle + (account.count / totalAccounts) * 360;
    nextAngle = endAngle;
    return { ...account, startAngle, endAngle };
  });

  return (
    <svg
      className="role-pie-svg"
      viewBox="0 0 220 132"
      role="img"
      aria-label={`Gráfica de pastel 3D: ${accountTypes.map((account) => `${account.count.toLocaleString("es-MX")} ${account.label}`).join(", ")}`}
    >
      <defs>
        <filter id="pieChartShadow" x="-20%" y="-30%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <ellipse cx="110" cy="124" rx="72" ry="5" fill="#48335f" opacity=".14" filter="url(#pieChartShadow)" />
      {slices.map((slice) => {
        const frontStart = Math.max(slice.startAngle, 0);
        const frontEnd = Math.min(slice.endAngle, 180);
        if (frontEnd <= frontStart) return null;
        const start = point(frontStart);
        const end = point(frontEnd);
        const span = frontEnd - frontStart;
        const largeArc = span > 180 ? 1 : 0;
        const wallPath = [
          `M ${start.x} ${start.y}`,
          `A ${chart.rx} ${chart.ry} 0 ${largeArc} 1 ${end.x} ${end.y}`,
          `L ${end.x} ${end.y + chart.depth}`,
          `A ${chart.rx} ${chart.ry} 0 ${largeArc} 0 ${start.x} ${start.y + chart.depth}`,
          "Z",
        ].join(" ");
        return <path key={`${slice.key}-side`} d={wallPath} fill={slice.sideColor} />;
      })}
      {slices.map((slice) => {
        const start = point(slice.startAngle);
        const end = point(slice.endAngle);
        const span = slice.endAngle - slice.startAngle;
        const largeArc = span > 180 ? 1 : 0;
        const facePath = [
          `M ${chart.cx} ${chart.cy}`,
          `L ${start.x} ${start.y}`,
          `A ${chart.rx} ${chart.ry} 0 ${largeArc} 1 ${end.x} ${end.y}`,
          "Z",
        ].join(" ");
        return <path key={slice.key} d={facePath} fill={slice.pieColor} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />;
      })}
    </svg>
  );
}

function UserRolesPanel({ activeRole, setActiveRole, onManageUsers }) {
  const totalAccounts = accountTypes.reduce((total, account) => total + account.count, 0);
  const visibleAccounts = recentAccounts.filter((account) => activeRole === "all" || account.typeKey === activeRole).slice(0, 4);
  const activeRoleLabel = accountTypes.find((account) => account.key === activeRole)?.label || "Todos los tipos";

  return (
    <article className="panel user-roles-panel" id="admin-user-roles">
      <div className="panel-header">
        <div><h2>Cuentas de la plataforma</h2><p>Datos de demostración · Administradores, RH y usuarios</p></div>
        <button className="text-button" onClick={onManageUsers}>Gestionar usuarios <Icon name="arrow" size={14} /></button>
      </div>
      <div className="user-roles-layout">
        <div className="role-chart-column">
          <div className="role-pie-wrap">
            <Pie3DChart totalAccounts={totalAccounts} />
          </div>
          <div className="role-chart-total"><strong>{totalAccounts.toLocaleString("es-MX")}</strong><span>cuentas totales</span></div>
          <span className="role-chart-caption">Distribución por tipo de cuenta</span>
        </div>
        <div className="role-management">
          <div className="role-type-cards" role="group" aria-label="Filtrar cuentas por tipo">
            {accountTypes.map((account) => (
              <button
                type="button"
                key={account.key}
                className={`role-type-card role-type-${account.tone} ${activeRole === account.key ? "is-selected" : ""}`}
                aria-pressed={activeRole === account.key}
                onClick={() => setActiveRole(activeRole === account.key ? "all" : account.key)}
              >
                <span className="role-type-icon"><img src={account.illustration} alt="" aria-hidden="true" /></span>
                <span className="role-type-copy"><strong>{account.count.toLocaleString("es-MX")}</strong><small>{account.label}</small></span>
              </button>
            ))}
          </div>
          <div className="role-account-list">
            <div className="role-account-heading"><div><strong>Cuentas recientes</strong><small>{activeRoleLabel}</small></div><span>{visibleAccounts.length} recientes</span></div>
            {visibleAccounts.map((account) => (
              <div className="role-account-row" key={account.email}>
                <span className={`role-account-avatar role-avatar-${account.tone}`}>{account.initials}</span>
                <span className="role-account-copy"><strong>{account.name}</strong><small>{account.email}</small></span>
                <span className={`role-account-tag role-tag-${account.tone}`}>{account.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function ActivityChart({ period, setPeriod }) {
  const isWeek = period === "7 días";
  const points = isWeek ? "0,112 62,96 124,103 186,71 248,82 310,54 372,64 434,29" : "0,112 62,96 124,104 186,72 248,83 310,55 372,65 434,29";
  return (
    <article className="panel activity-panel">
      <div className="panel-header">
        <div><h2>Actividad diaria</h2><p>Un resumen de la actividad en tu plataforma</p></div>
        <button className="select-button" onClick={() => setPeriod(isWeek ? "30 días" : "7 días")}>{period}<span className="select-caret">⌄</span></button>
      </div>
      <div className="chart-summary"><strong>2,845</strong><span>actividades <i>↗ 18.6%</i></span></div>
      <div className="chart-area">
        <div className="chart-y-labels"><span>300</span><span>225</span><span>150</span><span>75</span><span>0</span></div>
        <svg className="line-chart" viewBox="0 0 434 142" preserveAspectRatio="none" role="img" aria-label="Actividad diaria en aumento">
          <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9257ff" stopOpacity=".25" /><stop offset="100%" stopColor="#9257ff" stopOpacity="0" /></linearGradient></defs>
          {[18, 46, 74, 102, 130].map((y) => <line key={y} x1="0" y1={y} x2="434" y2={y} className="chart-grid" />)}
          <polygon points={`0,130 ${points} 434,130`} fill="url(#chartFill)" />
          <polyline points={points} className="chart-line" />
          {points.split(" ").map((point, index) => { const [cx, cy] = point.split(","); return <circle key={index} cx={cx} cy={cy} r="3.3" className="chart-dot" />; })}
        </svg>
      </div>
      <div className="chart-x-labels"><span>01 Jun</span><span>05 Jun</span><span>10 Jun</span><span>15 Jun</span><span>20 Jun</span><span>25 Jun</span><span>30 Jun</span></div>
    </article>
  );
}

function ApplicationsPanel({ query }) {
  const filtered = applications.filter((item) => `${item.name} ${item.role}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <article className="panel applications-panel">
      <div className="panel-header">
        <div><h2>Postulaciones recientes</h2><p>Últimos candidatos que aplicaron</p></div>
        <button className="text-button">Ver todas <Icon name="arrow" size={14} /></button>
      </div>
      <div className="application-list">
        {filtered.length ? filtered.map((item) => (
          <button className="application-row" key={item.name}>
            <span className={`avatar application-avatar-art ${item.color}`} aria-hidden="true"><img src={item.illustration} alt="" /></span>
            <span className="application-info"><strong>{item.name}</strong><small>{item.role}</small></span>
            <span className={`status-pill ${item.status === "Entrevista" ? "status-blue" : item.status === "Preselección" ? "status-orange" : ""}`}>{item.status}</span>
            <span className="application-time">{item.time}</span>
            <Icon name="chevron" size={15} className="row-chevron" />
          </button>
        )) : <p className="empty-state">No encontramos postulaciones para “{query}”.</p>}
      </div>
    </article>
  );
}

function VacancyPanel() {
  return (
    <article className="panel vacancies-panel">
      <div className="panel-header">
        <div><h2>Vacantes más postuladas</h2><p>Oportunidades con mayor interés</p></div>
        <button className="icon-button" aria-label="Más opciones"><Icon name="dots" size={17} /></button>
      </div>
      <div className="vacancy-list">
        {vacancies.map((item, index) => (
          <button className="vacancy-row" key={item.title}>
            <span className={`vacancy-symbol ${item.color}`}><Icon name={item.icon} size={13} /></span>
            <span className="vacancy-info"><strong>{item.title}</strong><small>{item.department}</small></span>
            <span className="vacancy-count"><strong>{item.count}</strong><small>aplicaciones</small></span>
            <span className="vacancy-rank">0{index + 1}</span>
          </button>
        ))}
      </div>
    </article>
  );
}

function ResourcePanel() {
  return (
    <article className="panel resource-panel">
      <div className="panel-header">
        <div><h2>Almacenamiento</h2><p>Uso de recursos de tu espacio</p></div>
        <button className="text-button">Ver detalles <Icon name="arrow" size={14} /></button>
      </div>
      <div className="storage-items">
        <div className="storage-item">
          <div className="storage-title"><span className="storage-icon purple"><Icon name="file" size={15} /></span><span><strong>Almacenamiento</strong><small>Documentos y archivos</small></span><b>68.4 GB</b></div>
          <div className="progress-track"><span className="progress-purple" style={{ width: "68%" }} /></div>
          <div className="storage-foot"><span>68% utilizado</span><span>100 GB</span></div>
        </div>
        <div className="storage-item">
          <div className="storage-title"><span className="storage-icon blue"><Icon name="building" size={15} /></span><span><strong>Base de datos</strong><small>Registros almacenados</small></span><b>1.2 GB</b></div>
          <div className="progress-track"><span className="progress-blue" style={{ width: "24%" }} /></div>
          <div className="storage-foot"><span>24% utilizado</span><span>5 GB</span></div>
        </div>
      </div>
    </article>
  );
}

function QuickActions({ setActivePage }) {
  const actions = [
    { title: "Moderar vacantes", detail: "Revisa y aprueba publicaciones", icon: "briefcase", tone: "purple", page: "Vacantes" },
    { title: "Gestionar usuarios", detail: "Administra permisos y accesos", icon: "users", tone: "blue", page: "Usuarios" },
    { title: "Ver reportes", detail: "Analiza el rendimiento mensual", icon: "chart", tone: "orange", page: "Reportes" },
    { title: "Configuración", detail: "Personaliza tu espacio de trabajo", icon: "settings", tone: "green", page: "Configuración" },
  ];
  return (
    <article className="panel quick-panel">
      <div className="panel-header"><div><h2>Acciones rápidas</h2><p>Atajos para tus tareas frecuentes</p></div></div>
      <div className="quick-grid">
        {actions.map((action) => <button className="quick-action" key={action.title} onClick={() => setActivePage(action.page)}>
          <span className={`quick-icon ${action.tone}`}><Icon name={action.icon} size={17} /></span>
          <span><strong>{action.title}</strong><small>{action.detail}</small></span>
          <Icon name="chevron" size={15} className="quick-chevron" />
        </button>)}
      </div>
    </article>
  );
}

function AdminDashboard() {
  const [activePage, setActivePage] = useState("Inicio");
  const [period, setPeriod] = useState("30 días");
  const [query, setQuery] = useState("");
  const [activeRole, setActiveRole] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [showAllMetrics, setShowAllMetrics] = useState(false);
  const pageTitle = activePage === "Inicio" ? "Dashboard administrativo" : activePage;
  const pageSubtitle = activePage === "Inicio" ? "Resumen general de la plataforma" : `Gestiona ${activePage.toLowerCase()} y mantén todo bajo control`;
  const greeting = useMemo(() => new Intl.DateTimeFormat("es", { weekday: "long", day: "numeric", month: "long" }).format(new Date()), []);

  useEffect(() => {
    document.title = "Dashboard administrativo | Amatia";
  }, []);

  return (
    <div className="app-shell admin-dashboard">
      <Sidebar activePage={activePage} setActivePage={setActivePage} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Abrir menú"><Icon name="menu" size={20} /></button>
          <div className="breadcrumb"><span>Amatia</span><Icon name="chevron" size={14} /><strong>{activePage}</strong></div>
          <div className="topbar-actions">
            <label className="search-box"><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar candidato..." aria-label="Buscar candidatos" /><kbd>⌘ K</kbd></label>
            <div className="notification-wrap">
              <button className={`icon-button notification-button ${notificationsOpen ? "pressed" : ""}`} onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notificaciones">
                <Icon name="bell" size={18} /><span className="notification-dot" />
              </button>
              {notificationsOpen && <div className="notification-popover"><strong>Notificaciones</strong><p><span className="notification-bullet" />Tienes 8 nuevas postulaciones.</p><p><span className="notification-bullet green-bullet" />Una vacante fue aprobada.</p><small>Actualizado hace unos minutos</small></div>}
            </div>
            <span className="topbar-divider" />
            <button className="profile-button"><span className="avatar profile-avatar">MG</span><span className="profile-info"><strong>María González</strong><small>Administradora</small></span><span className="profile-caret">⌄</span></button>
          </div>
        </header>

        <div className="content-wrap">
          <section className="page-heading">
            <div><div className="eyebrow"><span className="live-dot" />PANEL DE CONTROL <span className="eyebrow-separator">/</span> {greeting}</div><h1>{pageTitle}</h1><p>{pageSubtitle}</p></div>
            <div className="heading-actions"><button className="secondary-button"><Icon name="download" size={16} /> Exportar reporte</button><button className="primary-button" onClick={() => setActivePage("Vacantes")}><Icon name="plus" size={17} /> Nueva vacante</button></div>
          </section>

          <section className="metrics-grid" aria-label="Métricas principales">
            {metricData.map((item) => <MetricCard key={item.label} item={item} />)}
          </section>

          <UserRolesPanel activeRole={activeRole} setActiveRole={setActiveRole} onManageUsers={() => setActivePage("Usuarios")} />

          <section className="dashboard-grid">
            <ActivityChart period={period} setPeriod={setPeriod} />
            <ApplicationsPanel query={query} />
          </section>

          <section className="lower-grid">
            <VacancyPanel />
            <ResourcePanel />
          </section>

          <section className="quick-section">
            <QuickActions setActivePage={setActivePage} />
            <div className="tip-card"><span className="tip-icon"><Icon name="spark" size={17} /></span><div><strong>Un buen equipo empieza aquí</strong><p>Explora nuevas herramientas para encontrar al talento que buscas.</p><button onClick={() => setActivePage("Reportes")}>Descubrir insights <Icon name="arrow" size={13} /></button></div><div className="tip-orb tip-orb-one" /><div className="tip-orb tip-orb-two" /></div>
          </section>
          <footer className="page-footer"><span>© 2025 Amatia, Inc.</span><span><i /> Todos los sistemas operativos</span><a href="#" onClick={(event) => event.preventDefault()}>Ayuda y soporte</a></footer>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
