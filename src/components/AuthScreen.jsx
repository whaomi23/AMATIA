import React, { useEffect, useState } from "react";

const roles = {
  usuario: {
    name: "Talento",
    account: "Candidato/a",
    mark: "T",
    loginTitle: "Qué bueno verte de nuevo",
    registerTitle: "Tu próximo paso empieza aquí",
    loginDescription: "Entra a tu espacio y encuentra oportunidades hechas para ti.",
    registerDescription: "Crea tu perfil y postúlate con un CV único para cada vacante.",
    benefit: "Tu CV se comparte solo con la empresa a la que postulas.",
    illustration: "/images/access-talent.png",
    registerFields: ["name", "email", "password", "confirm"],
  },
  rh: {
    name: "Recursos Humanos",
    account: "Equipo de RH",
    mark: "RH",
    loginTitle: "Gestiona el talento que buscas",
    registerTitle: "Encuentra a tu próximo gran equipo",
    loginDescription: "Accede a tus vacantes y conoce a cada candidato.",
    registerDescription: "Crea el espacio de tu empresa y empieza a publicar vacantes.",
    benefit: "Organiza postulaciones, vacantes y candidatos desde un solo lugar.",
    illustration: "/images/login-rh-illustration.png",
    registerFields: ["name", "company", "email", "password", "confirm"],
  },
  admin: {
    name: "Administración",
    account: "Administrador/a",
    mark: "A",
    loginTitle: "Administración de Amatia",
    registerTitle: "Solicita tu acceso de administrador",
    loginDescription: "Ingresa al panel de control de la plataforma.",
    registerDescription: "El registro administrativo requiere una invitación autorizada.",
    benefit: "Acceso reservado para el equipo administrador de Amatia.",
    illustration: "/images/access-admin.png",
    registerFields: ["name", "email", "invite", "password", "confirm"],
  },
};

const fieldDetails = {
  name: { label: "Nombre completo", type: "text", placeholder: "Tu nombre y apellido", autoComplete: "name" },
  company: { label: "Empresa", type: "text", placeholder: "Nombre de tu empresa", autoComplete: "organization" },
  email: { label: "Correo electrónico", type: "email", placeholder: "tu@correo.com", autoComplete: "email" },
  invite: { label: "Código de invitación", type: "text", placeholder: "Ingresa tu código", autoComplete: "off" },
};

function Brand({ href = "/" }) {
  return <a className="auth-brand" href={href}><span className="auth-brand-mark"><span /></span><span>amatia<span>.</span></span></a>;
}

function Field({ id, label, type, placeholder, autoComplete, value, onChange, required = true }) {
  return (
    <label className="auth-field" htmlFor={id}>
      <span>{label}</span>
      <input id={id} name={id} type={type} placeholder={placeholder} autoComplete={autoComplete} value={value} onChange={onChange} required={required} minLength={type === "password" ? 8 : undefined} />
    </label>
  );
}

export default function AuthScreen({ role, mode }) {
  const config = roles[role];
  const isRegister = mode === "register";
  const [values, setValues] = useState({ name: "", company: "", email: "", invite: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.title = `${isRegister ? "Crear cuenta" : "Iniciar sesión"} | ${config.name} — Amatia`;
  }, [config.name, isRegister]);

  const update = (key) => (event) => {
    setNotice("");
    setValues((current) => ({ ...current, [key]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    if (isRegister && values.password !== values.confirm) {
      setNotice("Las contraseñas no coinciden. Revísalas e inténtalo de nuevo.");
      return;
    }
    setNotice("Esta pantalla es una demostración. Conecta el servicio de autenticación para habilitar el acceso.");
  };

  const pageTitle = isRegister ? config.registerTitle : config.loginTitle;
  const pageDescription = isRegister ? config.registerDescription : config.loginDescription;
  const visibleFields = isRegister
    ? config.registerFields.filter((field) => !["password", "confirm"].includes(field))
    : ["email"];

  return (
    <main className={`auth-page auth-${role} ${isRegister ? "auth-register" : "auth-login"}`}>
      <div className="auth-topline">
        <Brand />
        <a className="auth-back-link" href="/acceso">Cambiar tipo de cuenta</a>
      </div>
      <div className="auth-layout">
        <section className="auth-promo">
          <div className="auth-promo-kicker"><span className="auth-online-dot" /> AMATIA <span>/</span> {config.account.toUpperCase()}</div>
          {!isRegister && <img className="auth-promo-illustration" src={config.illustration} alt="" aria-hidden="true" />}
          <span className="auth-role-mark">{config.mark}</span>
          <h1>{role === "usuario" ? <>Las oportunidades<br />correctas te encuentran.</> : role === "rh" ? <>El mejor talento<br />merece encontrarte.</> : <>Un solo espacio.<br />Toda la plataforma.</>}</h1>
          <p>{config.benefit}</p>
          <div className="auth-promo-foot"><span className="auth-promo-check">✓</span> Una experiencia más clara, humana y hecha para avanzar.</div>
          <div className="auth-deco auth-deco-one" /><div className="auth-deco auth-deco-two" /><div className="auth-deco auth-deco-three" />
        </section>

        <section className="auth-form-side">
          <div className="auth-card">
            <div className="auth-card-heading">
              <span className="auth-role-chip"><span>{config.mark}</span>{config.name}</span>
              <h2>{pageTitle}</h2>
              <p>{pageDescription}</p>
            </div>

            <form className="auth-form" onSubmit={submit}>
              {visibleFields.map((field) => {
                const details = fieldDetails[field];
                return <Field key={field} id={`${role}-${field}`} {...details} value={values[field]} onChange={update(field)} />;
              })}

              <div className="auth-field">
                <label htmlFor={`${role}-password`}>Contraseña</label>
                <div className="auth-password-wrap">
                  <input id={`${role}-password`} name="password" type={showPassword ? "text" : "password"} placeholder="Mínimo 8 caracteres" autoComplete={isRegister ? "new-password" : "current-password"} value={values.password} onChange={update("password")} minLength={8} required />
                  <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>{showPassword ? "Ocultar" : "Mostrar"}</button>
                </div>
              </div>

              {isRegister && <div className="auth-field">
                <label htmlFor={`${role}-confirm`}>Confirmar contraseña</label>
                <div className="auth-password-wrap">
                  <input id={`${role}-confirm`} name="confirm" type={showConfirm ? "text" : "password"} placeholder="Escribe de nuevo tu contraseña" autoComplete="new-password" value={values.confirm} onChange={update("confirm")} minLength={8} required />
                  <button type="button" className="password-toggle" onClick={() => setShowConfirm(!showConfirm)} aria-label={showConfirm ? "Ocultar confirmación" : "Mostrar confirmación"}>{showConfirm ? "Ocultar" : "Mostrar"}</button>
                </div>
              </div>}

              {!isRegister && <div className="auth-form-options">
                <label className="auth-checkbox"><input type="checkbox" name="remember" /><span>Recordarme</span></label>
                <button type="button" className="auth-inline-link" onClick={() => setNotice("La recuperación de contraseña estará disponible al conectar la autenticación.")}>¿Olvidaste tu contraseña?</button>
              </div>}

              {isRegister && <label className="auth-checkbox auth-terms"><input type="checkbox" required /><span>Acepto los <a href="/acceso" onClick={(event) => { event.preventDefault(); setNotice("Los términos y condiciones se añadirán antes de publicar el servicio."); }}>términos de servicio</a> y la política de privacidad.</span></label>}

              {notice && <p className="auth-notice" role="status">{notice}</p>}
              <button type="submit" className="auth-submit argon-btn argon-btn-primary">{isRegister ? "Crear cuenta" : "Iniciar sesión"} <span>→</span></button>
            </form>

            <div className="auth-switch">{isRegister ? "¿Ya tienes una cuenta?" : "¿Aún no tienes cuenta?"} <a href={`/${role}/${isRegister ? "login" : "registro"}`}>{isRegister ? "Inicia sesión" : "Crear cuenta"}</a></div>
            {role === "rh" && !isRegister && <div className="auth-demo-link"><a href="/rh/dashboard">Ver dashboard de RH <span>→</span></a><small>Vista previa con datos de ejemplo</small></div>}
            {role === "admin" && !isRegister && <div className="auth-demo-link"><a href="/admin/dashboard">Ver dashboard administrativo <span>→</span></a><small>Vista previa con datos de demostración</small></div>}
            {role === "admin" && isRegister && <p className="auth-invite-note">Tu código de invitación será verificado cuando conectemos el servicio.</p>}
          </div>
          <p className="auth-secure-note"><span>◇</span> Tu información se mantiene privada y segura.</p>
        </section>
      </div>
      <footer className="auth-footer"><span>© 2025 Amatia</span><a href="/acceso">Ayuda</a><a href="/">Explorar vacantes</a></footer>
    </main>
  );
}
