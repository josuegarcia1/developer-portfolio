# P00 — Validación y despliegue V1.1

Fecha: 29 de noviembre de 2026.
Estado: diseño aprobado por el propietario; producción operativa; cierre funcional pendiente.

## Trazabilidad

- Código desplegado: 5ff80645e6521aded55061c2266c745ff5334807
- Rama principal: master (integración fast-forward, sin conflictos).
- Rama de rediseño conservada: feat/ux-ui-redesign.
- Preview: dpl_FJJwBeEbdj66cU4P4th4DtVFgsNs.
- Producción: dpl_5WPmndFdna2u4LcSqPsb1vKy6yPf, estado READY, build 21 s.
- URL principal: https://developer-portfolio-kappa-eosin.vercel.app
- URL alternativa: https://developer-portfolio-telefonia2.vercel.app
- Versión anterior: 1b1cfbc3551e00c2c171ae5048721e54b9c0ae10.
- Node.js 22.x y npm ci, sin cambios de dependencias respecto a la versión técnica consolidada.
- Despliegue manual por API, conexión automática GitHub–Vercel no habilitada.

## Evidencia de validación

| Comprobación | Resultado |
| --- | --- |
| Preview V1.1 | READY, build 31 s |
| Producción V1.1 | READY, build 21 s |
| ESLint --max-warnings=0 | Superado |
| TypeScript (next build) | Superado |
| Compilación Next.js | Superada |
| GET / | HTTP 200; nuevo hero, especialidades y contacto presentes |
| GET /projects | HTTP 200 |
| GET /projects/no-existe | HTTP 404 |
| GET /images/workspace.svg | HTTP 200; recurso SVG |
| Aprobación de diseño | Confirmada por propietario |
| Responsive real, teclado, Lighthouse | Pendiente de pruebas en navegador |
| Acceso anónimo independiente | Pendiente; entorno local sin resolución DNS. La configuración de Vercel mantiene protegidas únicamente las previews. Las comprobaciones HTTP anteriores se realizaron mediante integración autenticada. |
| CV y datos profesionales | Pendiente de revisión antes de publicación definitiva |

La auditoría npm en la preview informó cero vulnerabilidades conocidas. npm advierte que ESLint 9.39.5 está fuera de soporte; se conserva por ahora para no alterar dependencias durante el cierre y se registra como mantenimiento pendiente.

No se han añadido proyectos ficticios, CV, servicios de pago ni cambios en repositorios ajenos.
