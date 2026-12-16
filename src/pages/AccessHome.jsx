import React, { useEffect } from "react";

const accountTypes = [
  { role: "usuario", illustration: "/images/access-talent.png", name: "Busco trabajo", title: "Encuentra tu próxima oportunidad", description: "Explora vacantes y adjunta un CV diferente para cada postulación.", login: "/usuario/login", register: "/usuario/registro", tone: "talent" },
  { role: "rh", illustration: "/images/access-rh.png", name: "Soy de RH", title: "Encuentra al talento ideal", description: "Publica oportunidades y organiza tus procesos de selección.", login: "/rh/login", register: "/rh/registro", tone: "people" },
  { role: "admin", illustration: "/images/access-admin.png", name: "Administración", title: "Gestiona la plataforma", description: "Acceso al espacio administrativo de Amatia.", login: "/admin/login", register: "/admin/registro", tone: "admin" },
];

export default function AccessHome() {
  useEffect(() => {
    document.title = "Elegir tipo de cuenta — Amatia";
  }, []);

  return (
    <main className="access-page">
      <header className="access-header">
        <a className="auth-brand" href="/"><span className="auth-brand-mark"><span /></span><span>amatia<span>.</span></span></a>
        <a className="auth-back-link" href="/">Volver a vacantes <span>↗</span></a>
      </header>
      <section className="access-content">
        <div className="access-intro">
          <span className="access-eyebrow"><i /> UN ESPACIO PARA CADA CAMINO</span>
          <h1>¿Cómo quieres entrar<br />a <span>Amatia</span>?</h1>
          <p>Elige tu tipo de cuenta para acceder a la experiencia que necesitas.</p>
        </div>
        <div className="access-cards">
          {accountTypes.map((account) => <article className={`access-card access-${account.tone}`} key={account.role}>
            <div className="access-illustration"><img src={account.illustration} alt="" aria-hidden="true" /></div>
            <span className="access-account-type">{account.name}</span>
            <h2>{account.title}</h2>
            <p>{account.description}</p>
            {account.role === "admin" && <span className="admin-invite-label">Registro requiere invitación</span>}
            <div className="access-actions"><a className="access-primary-link argon-btn argon-btn-primary" href={account.login}>Iniciar sesión <span>→</span></a><a className="access-secondary-link" href={account.register}>Crear cuenta</a></div>
          </article>)}
        </div>
        <p className="access-footer-note">¿Solo quieres conocer las oportunidades? <a href="/">Explora vacantes sin iniciar sesión <span>↗</span></a></p>
      </section>
      <footer className="access-footer"><span>© 2025 Amatia</span><span>Tu camino profesional empieza aquí.</span><a href="/">Privacidad y ayuda</a></footer>
    </main>
  );
}
