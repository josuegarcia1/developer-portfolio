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

V1.2 — P00 cerrado y aceptado funcionalmente por el propietario el 29 de noviembre de 2026. Producción operativa, CV público V1.2 disponible y seis pruebas manuales de aceptación confirmadas. Auditoría Lighthouse y pruebas independientes multidispositivo pendientes de mantenimiento; sin puntuaciones inventadas. P01 Expense Tracker V1.0 cerrado e incorporado al catálogo; P02 Weather App V1.0 cerrado e incorporado al catálogo; P03 Product Catalog V1.0 cerrado e incorporado al catálogo; CI y QA avanzada diferidas. P04 Task Manager V1.0 publicado e incorporado; validación interactiva y QA avanzada pendientes de mantenimiento. P05 Inventory Manager es el siguiente proyecto.

[Portafolio en Vercel](https://developer-portfolio-kappa-eosin.vercel.app)

## Documentación

- [Alcance](docs/scope-v1.md)
- [Diseño inicial V1.0](docs/design-v1.md)
- [Rediseño V1.1](docs/design-v1.1.md)
- [Validación V1.1](docs/validation-v1.1.md)
- [Publicación CV V1.2](docs/cv-publication-v1.md)
- [Auditoría final V1.2](docs/quality-v1.2.md)
- [Acta de cierre V1.2](docs/closure-v1.2.md)
- [Arquitectura](docs/architecture-v1.md)

## Licencia

MIT.
