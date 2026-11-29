# Developer Portfolio

Portafolio profesional de Josué García — Software Developer / Ingeniero Electrónico.

## Objetivo

Presentar proyectos finalizados y conocimientos técnicos a través de un sitio sencillo, público y responsive.

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, GitHub y Vercel.

## Desarrollo local

Requisitos: Node.js 22.x y npm.

```bash
npm ci
npm run dev
```

Abrir http://localhost:3000.

## Verificación

```bash
npm run lint
npm run typecheck
npm run build
```

Las dependencias están fijadas en package-lock.json. Usar npm ci para instalaciones reproducibles.

## Arquitectura

- app/: rutas y composición.
- src/features/: componentes y datos organizados por funcionalidades.
- src/shared/: componentes compartidos.
- docs/: alcance, diseño y arquitectura.

Sin backend, base de datos ni autenticación.

## Estado

V1.1 — rediseño UX/UI aprobado e integrado en master. Producción verificada en Vercel con Node.js 22.x, npm ci, ESLint sin advertencias y compilación TypeScript/Next.js. Las rutas principales responden correctamente. El cierre funcional queda pendiente de revisión del CV público, contraste de datos profesionales, pruebas visuales multidispositivo, medición de accesibilidad/rendimiento y comprobación anónima independiente. P01/P02 se identifican como planificados, sin demos ficticias.

[Portafolio en Vercel](https://developer-portfolio-kappa-eosin.vercel.app)

## Documentación

- [Alcance](docs/scope-v1.md)
- [Diseño inicial V1.0](docs/design-v1.md)
- [Rediseño V1.1](docs/design-v1.1.md)
- [Validación V1.1](docs/validation-v1.1.md)
- [Arquitectura](docs/architecture-v1.md)

## Licencia

MIT.
