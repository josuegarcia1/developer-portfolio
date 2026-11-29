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

V1.2 — diseño aprobado y CV público V1.2 incorporado, con integridad del PDF verificada. Producción READY; build, lint, TypeScript y rutas principales comprobados. Pendientes: pruebas de navegador multidispositivo, Lighthouse y acceso anónimo independiente. P01/P02 siguen planificados.

[Portafolio en Vercel](https://developer-portfolio-kappa-eosin.vercel.app)

## Documentación

- [Alcance](docs/scope-v1.md)
- [Diseño inicial V1.0](docs/design-v1.md)
- [Rediseño V1.1](docs/design-v1.1.md)
- [Validación V1.1](docs/validation-v1.1.md)
- [Publicación CV V1.2](docs/cv-publication-v1.md)
- [Auditoría final V1.2](docs/quality-v1.2.md)
- [Arquitectura](docs/architecture-v1.md)

## Licencia

MIT.
