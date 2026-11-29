# P00 — Auditoría final V1.2

Fecha: 29 de noviembre de 2026.
Producción: https://developer-portfolio-kappa-eosin.vercel.app
Código funcional desplegado: 8fffe1ff3c0b1cf59ab3898f75e5476f4fbe07c8.
Estado: producción operativa, cierre funcional aceptado por el propietario; auditoría independiente pendiente de mantenimiento.

## Validaciones observadas
- HTTP 200: /, /projects y /cv/CV_Josue_Garcia_Publico_V1.2_revision.pdf (application/pdf, 82006 bytes).
- HTTP 404: /projects/no-existe.
- HTTP 200 para cinco ilustraciones SVG y la hoja CSS compilada.
- HTML: lang=es, un H1, título, descripción, viewport, cinco imágenes con texto alternativo, sin IDs duplicados ni destinos internos de fragmento inexistentes.
- CSS: media queries presentes. No equivale a una prueba responsive de navegador.
- Perfil personal GitHub actualizado en commit 075ff0cfa25a0675a974092192d81b6125c21fa1: posicionamiento sin etiquetas de seniority, enlace al CV y V1.2.

## Validación independiente
- La conexión local no resolvió el dominio; el acceso mediante herramienta web externa tampoco fue posible. No implica que el sitio esté caído.
- Rama aislada qa/p00-final-validation, commit 2f6be632ffe3b030a2b815cb1b3f3594aef39b61. Workflow usa runner estándar de repositorio público, no usa secretos, no publica ni modifica producción. Comprueba HTTP anónimo y hash del CV, Playwright (375, 390, 768, 1024, 1440 px), axe y Lighthouse móvil/escritorio.
- Ejecución https://github.com/josuegarcia1/developer-portfolio/actions/runs/46310502755: conclusión failure, job sin pasos registrados; descarga de log devolvió 404 BlobNotFound. No existe evidencia para atribuir la causa al código de la web, ni para afirmar que las pruebas se ejecutaron.
- Las comprobaciones HTTP observadas arriba se realizaron con el conector Vercel autenticado.

## Hallazgos y pendientes de la auditoría original
- Acceso sin sesión iniciada, visualización y descarga del PDF en navegador.
- Sin desbordamiento horizontal en móvil, tablet y escritorio; menú y navegación por teclado.
- Informe Lighthouse de rendimiento, accesibilidad, buenas prácticas y SEO (objetivos, no puntuaciones medidas: >90 rendimiento, >95 accesibilidad y SEO).
- Revisión de hallazgos de accesibilidad y cierre.
- No cambiar el diseño aprobado salvo defecto reproducible. P01 aún no iniciado al momento de esta auditoría.

## Aceptación posterior — 29 de noviembre de 2026

El propietario confirmó las seis pruebas manuales propuestas y autorizó el cierre funcional y el inicio de P01. El acceso en pestaña privada, menú, visualización/descarga del CV, ausencia de desplazamiento horizontal y enlaces sociales quedan aceptados por el propietario. No se presentan como pruebas automatizadas ni multidispositivo independientes. Lighthouse, axe y pruebas de teclado quedan pendientes de mantenimiento. Véase [acta de cierre](closure-v1.2.md).
