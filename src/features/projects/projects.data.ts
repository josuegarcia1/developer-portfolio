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
}];
