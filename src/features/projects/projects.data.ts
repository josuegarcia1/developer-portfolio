import type { Project } from "./project.model";

export const projects: Project[] = [{
  slug: "expense-tracker",
  title: "Expense Tracker",
  description: "Aplicación de finanzas personales para registrar ingresos, gastos y consultar balances en pesos chilenos.",
  solution: "Organiza las finanzas personales sin cuentas ni servidores, con persistencia local y análisis de movimientos.",
  technologies: ["JavaScript", "HTML5", "CSS3", "Vite", "Chart.js", "LocalStorage"],
  features: ["Registro, edición y eliminación de movimientos", "Categorías personalizables y filtros", "Dashboard y gráficos interactivos", "Exportación CSV y recuperación de datos", "Diseño responsive; 12 pruebas Node y flujos Playwright verificados"],
  architecture: "Arquitectura modular por funcionalidades, con separación de dominio, estado, persistencia y vistas. Despliegue estático en Vercel. V1.0 aceptada funcionalmente; Lighthouse de rendimiento y Safari real pendientes de mantenimiento.",
  image: "/images/expense-tracker.jpg",
  imageAlt: "Captura real del dashboard de Expense Tracker con historial ficticio",
  repositoryUrl: "https://github.com/josuegarcia1/expense-tracker",
  demoUrl: "https://expense-tracker-five-cyan-82.vercel.app"
}, {
  slug: "weather-app",
  title: "Weather App",
  description: "Aplicación meteorológica internacional con pronósticos reales, búsqueda de ciudades y favoritos.",
  solution: "Consulta el clima de distintas ciudades, visualiza pronósticos de 24 horas y siete días y conserva datos recientes ante fallos de conexión.",
  technologies: ["React", "TypeScript", "Vite", "Open-Meteo", "LocalStorage", "Vitest", "Playwright"],
  features: ["Datos reales de Open-Meteo y búsqueda internacional", "Pronósticos horarios y semanales, indicadores y gráficos", "Favoritos y preferencias de unidades persistentes", "Caché validada, renovación periódica y control de peticiones simultáneas", "12 pruebas unitarias y 30 combinaciones responsive comprobadas"],
  architecture: "Componentes funcionales y hooks tipados, arquitectura por funcionalidades, contratos de API, cancelación de peticiones y persistencia local. V1.0 aceptada funcionalmente; Safari, rendimiento Lighthouse y ampliación accesible pendientes de mantenimiento.",
  image: "/images/weather-app.jpg",
  imageAlt: "Captura real de Weather App V0.3 con pronóstico de Santiago",
  repositoryUrl: "https://github.com/josuegarcia1/weather-app",
  demoUrl: "https://weather-app-telefonia2.vercel.app"
}, {
  slug: "product-catalog",
  title: "Product Catalog",
  description: "Catálogo responsive de tecnología y accesorios electrónicos con 24 productos organizados en seis categorías.",
  solution: "Permite descubrir, comparar y consultar productos mediante búsqueda, filtros combinados, ordenamiento y fichas técnicas, sin cuentas ni backend.",
  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "LocalStorage"],
  features: ["Catálogo de 24 productos y seis categorías", "Buscador, filtros, ordenamiento y paginación", "Fichas técnicas con galería y productos relacionados", "Favoritos con persistencia local", "Metadatos SEO y sitemap de 26 rutas"],
  architecture: "Next.js App Router y arquitectura modular por funcionalidades, componentes React tipados y persistencia local. Publicado en Vercel; validación HTTP y compilación completadas, pruebas avanzadas de navegador y CI diferidas.",
  image: "/images/product-catalog.svg",
  imageAlt: "Ilustración editorial de Product Catalog",
  repositoryUrl: "https://github.com/josuegarcia1/product-catalog",
  demoUrl: "https://product-catalog-zeta-dun.vercel.app"
}, {
  slug: "task-manager",
  title: "Task Manager",
  description: "Gestor personal de tareas desarrollado con Flutter y GetX, con prioridades, categorías, fechas límite y persistencia local.",
  solution: "Organiza tareas personales, de trabajo y estudios sin cuentas ni backend, mediante una interfaz reactiva y un resumen de progreso.",
  technologies: ["Flutter", "Dart", "GetX", "SharedPreferences", "Material 3"],
  features: ["Crear, editar y eliminar tareas", "Estados, prioridades y categorías", "Búsqueda y filtros combinados", "Fechas límite y resumen de progreso", "Persistencia local mediante SharedPreferences"],
  architecture: "Modelo de dominio inmutable, repositorio de persistencia, controlador GetX y widgets Stateless/GetView. Flutter Web compilado y publicado en Vercel; interacción real, pruebas unitarias y builds nativos pendientes de comprobación.",
  image: "/images/task-manager.svg",
  imageAlt: "Ilustración conceptual del gestor de tareas; no es una captura de pantalla",
  repositoryUrl: "https://github.com/josuegarcia1/task-manager",
  demoUrl: "https://task-manager-eosin-six.vercel.app"
}, {
  "slug": "inventory-manager",
  "title": "Inventory Manager",
  "description": "Aplicación full-stack de gestión de inventario para un taller técnico, con catálogo, categorías, movimientos y alertas de existencias.",
  "solution": "Centraliza el control de inventario mediante una interfaz editorial responsive y una API REST conectada a PostgreSQL. La demo pública permite consultar datos ficticios sin modificar existencias.",
  "technologies": [
    "Node.js",
    "Express",
    "TypeScript",
    "Prisma ORM",
    "PostgreSQL",
    "Supabase",
    "JavaScript",
    "Playwright"
  ],
  "features": [
    "Dashboard con indicadores y distribución de stock por categoría",
    "Catálogo con búsqueda, filtros, paginación y alertas de stock bajo",
    "Historial de entradas y salidas de inventario",
    "API con escrituras autenticadas y transacciones atómicas; demo pública de solo lectura",
    "8 pruebas de backend aprobadas y cuatro pantallas verificadas en escritorio, tablet y móvil"
  ],
  "architecture": "Backend modular Express y TypeScript, servicios de dominio, Prisma ORM y PostgreSQL en Supabase con rol de lectura y RLS. Control de stock concurrente y rollback comprobados; frontend HTML/CSS/JavaScript D04 aprobado y publicado en Vercel. Lockfile y baseline de migraciones del entorno alojado pendientes de mantenimiento.",
  "image": "/images/inventory-manager.webp",
  "imageAlt": "Captura real del dashboard D04 de Inventory Manager con datos ficticios de PostgreSQL",
  "repositoryUrl": "https://github.com/josuegarcia1/inventory-manager",
  "demoUrl": "https://inventory-manager-dusky-ten.vercel.app"
}];
