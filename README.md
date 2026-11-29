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

V1.0 — primera implementación desplegada para validación. Build, lint, TypeScript y rutas básicas verificados en Vercel para el commit `fa19c5f`. Pendientes: pruebas visuales, verificación anónima, CV público aprobado, validación final con npm ci. Preview con Node.js 22 compilada correctamente; lockfile recuperado y comprobado.. Catálogo vacío hasta finalizar proyectos.

[Portafolio en Vercel](https://developer-portfolio-kappa-eosin.vercel.app)

## Documentación

- [Alcance](docs/scope-v1.md)
- [Diseño](docs/design-v1.md)
- [Arquitectura](docs/architecture-v1.md)

## Licencia

MIT.
