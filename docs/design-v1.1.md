# P00 — Rediseño UX/UI V1.1

Referencia elegida por el propietario: prototipo editorial cálido, fondo crema, verde petróleo y coral, con hero dividido, banda de resumen, especialidades, proyectos, timeline, sobre mí y contacto.

## Implementación
- Rama aislada feat/ux-ui-redesign; master y producción se preservan.
- CSS + Tailwind y componentes React existentes. Sin nuevas dependencias, servicios o fuentes remotas.
- Tipografía Georgia y Arial como sustitutos locales de la referencia.
- Ilustraciones SVG originales para el escritorio, la cordillera y proyectos. No son fotografías ni capturas reales. Se sustituirán las imágenes conceptuales de cada proyecto por capturas verificadas al terminarlo.
- La portada incluye P00 en validación y P01/P02 planificados, con estados explícitos. El catálogo conserva únicamente los proyectos finalizados. No se inventan métricas, empleadores o enlaces de demos.
- Menú móvil, expansión del stack y trayectoria, interacciones de foco y hover, respeto a reduced-motion. Sin filtros hasta disponer de un catálogo real.
- CV pendiente de aprobación; botón de contacto como alternativa provisional.
- Mantener datos profesionales existentes; confirmar fechas antes del cierre.

## Aceptación
Comparar la demo contra la referencia en escritorio y móvil, revisar diseño y navegación, compilar con npm ci, lint sin advertencias y TypeScript, y obtener aprobación antes de integrar a master o producción.
