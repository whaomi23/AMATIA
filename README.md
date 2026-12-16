# Amatia

[![Estado: en desarrollo](https://img.shields.io/badge/Estado-En%20desarrollo-F97316?style=for-the-badge)](https://github.com/whaomi23/AMATIA)
[![React 18](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=20232A)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![Font Awesome](https://img.shields.io/badge/Font_Awesome-Free_Solid-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)](https://fontawesome.com/)

Amatia es una experiencia de búsqueda de empleo que conecta a personas candidatas con oportunidades profesionales y ofrece espacios de interfaz para talento, Recursos Humanos y administración. Este repositorio contiene un prototipo frontend enfocado en UI/UX; utiliza datos de demostración y no requiere un backend para explorar sus pantallas.

## Experiencia y diseño

- Interfaz en español con una identidad visual violeta, superficies claras, acentos por categoría y controles con relieve.
- Diseño adaptable para escritorio y móvil.
- Navegación diferenciada por tipo de cuenta: talento, Recursos Humanos y administración.
- Búsqueda y filtros de vacantes por categoría.
- Flujo de postulación que permite adjuntar un CV diferente para cada vacante. En esta demo, el archivo permanece en el navegador y no se envía a un servidor.
- Pantallas de acceso, registro y dashboards con métricas y datos de muestra.
- Iconografía SVG y Font Awesome, con ilustraciones locales.

## Tecnologías

- **HTML5** para la estructura de la aplicación.
- **CSS3** para estilos, diseño adaptable, animaciones y efectos visuales.
- **JavaScript (ES modules)** y **JSX** para la lógica y los componentes.
- **React 18** y **React DOM** para construir y renderizar las interfaces.
- **React Hooks** (`useState`, `useEffect`, `useMemo` y `useCallback`) para estado, efectos y cálculos de interfaz.
- **Vite 6** y **`@vitejs/plugin-react`** para desarrollo local y compilación.
- **Font Awesome Free Solid** y **React Font Awesome** para iconografía.
- **SVG inline** para iconos e ilustraciones de interfaz.
- **npm** para instalar y administrar dependencias.

El enrutamiento de demostración se resuelve con rutas de `window.location.pathname`; no se utiliza una librería externa de routing.

## Capturas

### Dashboard de talento

![Dashboard de talento](docs/screenshots/talent-dashboard.png)

### Selección de tipo de cuenta

![Selección de tipo de cuenta](docs/screenshots/access-account-selection.png)

### Acceso de administración

![Inicio de sesión de administración](docs/screenshots/admin-login.png)

### Dashboard de administración

![Dashboard de administración](docs/screenshots/admin-dashboard.png)

## Ilustraciones del proyecto

### Selección de cuenta

<table>
  <tr>
    <td align="center"><strong>Talento</strong><br><img src="./public/images/access-talent.png" width="180" alt="Ilustración de acceso para talento"></td>
    <td align="center"><strong>Recursos Humanos</strong><br><img src="./public/images/access-rh.png" width="180" alt="Ilustración de acceso para Recursos Humanos"></td>
    <td align="center"><strong>Administración</strong><br><img src="./public/images/access-admin.png" width="180" alt="Ilustración de acceso para administración"></td>
  </tr>
</table>

### Ilustraciones de roles y postulaciones

<table>
  <tr>
    <td align="center"><strong>Administración</strong><br><img src="./public/images/admin-role.png" width="180" alt="Avatar ilustrado de administración"></td>
    <td align="center"><strong>Recursos Humanos</strong><br><img src="./public/images/rh-role.png" width="180" alt="Avatar ilustrado de Recursos Humanos"></td>
    <td align="center"><strong>Talento</strong><br><img src="./public/images/talent-role.png" width="180" alt="Avatar ilustrado de talento"></td>
    <td align="center"><strong>Postulación</strong><br><img src="./public/images/application-avatar.png" width="180" alt="Avatar ilustrado para postulaciones"></td>
  </tr>
</table>

### Fondos de acceso

<table>
  <tr>
    <td align="center"><strong>Selección de cuenta</strong><br><img src="./public/images/access-waves.png" width="300" alt="Fondo de ondas de selección de cuenta"></td>
    <td align="center"><strong>Inicio de sesión</strong><br><img src="./public/images/login-waves.png" width="300" alt="Fondo de ondas de inicio de sesión"></td>
    <td align="center"><strong>Recursos Humanos</strong><br><img src="./public/images/login-rh-illustration.png" width="220" alt="Ilustración de inicio de sesión para Recursos Humanos"></td>
  </tr>
</table>

## Video

[![Reproducir video de Amatia](https://img.youtube.com/vi/vCBLGGVmCR0/hqdefault.jpg)](https://www.youtube.com/watch?v=vCBLGGVmCR0)

*Haz clic en la miniatura para reproducir el video en YouTube.*

## Ejecución local

Requisitos: Node.js y npm.

```bash
npm install
npm run dev
```

Vite mostrará la dirección local en la terminal. Para generar la versión de producción:

```bash
npm run build
```

## Rutas de demostración

| Ruta | Pantalla |
| --- | --- |
| `/` | Dashboard de talento |
| `/acceso` | Selección de tipo de cuenta |
| `/usuario/login` | Acceso de talento |
| `/usuario/registro` | Registro de talento |
| `/rh/login` | Acceso de Recursos Humanos |
| `/rh/registro` | Registro de Recursos Humanos |
| `/rh/dashboard` | Dashboard de Recursos Humanos |
| `/admin` o `/admin/dashboard` | Dashboard de administración |
| `/admin/login` | Acceso de administración |
| `/admin/registro` | Registro de administración |

## Alcance de la demo

Las cuentas, métricas, vacantes y postulaciones son datos de demostración. La autenticación y las acciones de gestión no están conectadas a servicios backend. El flujo de postulación valida el tipo y el tamaño del archivo en la interfaz, pero no lo carga a un servidor.
