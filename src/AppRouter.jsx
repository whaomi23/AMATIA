import React from "react";
import AccessHome from "./pages/AccessHome.jsx";
import AdminLogin from "./pages/admin/Auth/Login.jsx";
import AdminRegister from "./pages/admin/Auth/Register.jsx";
import AdminDashboard from "./pages/admin/UI/Dashboard.jsx";
import RhLogin from "./pages/rh/Auth/Login.jsx";
import RhRegister from "./pages/rh/Auth/Register.jsx";
import RhDashboard from "./pages/rh/UI/Dashboard.jsx";
import UsuarioLogin from "./pages/usuario/Auth/Login.jsx";
import UsuarioRegister from "./pages/usuario/Auth/Register.jsx";
import UsuarioDashboard from "./pages/usuario/UI/Dashboard.jsx";

const routes = {
  "/acceso": AccessHome,
  "/usuario/login": UsuarioLogin,
  "/usuario/registro": UsuarioRegister,
  "/rh/login": RhLogin,
  "/rh/registro": RhRegister,
  "/rh/dashboard": RhDashboard,
  "/admin/login": AdminLogin,
  "/admin/registro": AdminRegister,
  "/admin": AdminDashboard,
  "/admin/dashboard": AdminDashboard,
};

export default function AppRouter() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const Page = routes[path] || UsuarioDashboard;
  return <Page />;
}
