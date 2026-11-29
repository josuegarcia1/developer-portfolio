# Developer Portfolio

Portafolio profesional de Josué García — Software Developer / Ingeniero Electrónico.

## Objetivo

Presentar proyectos finalizados y conocimientos técnicos a través de un sitio sencillo, público y responsive.

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, GitHub y Vercel (despliegue pendiente).

## Desarrollo local

Requisitos: Node.js 22 o superior y npm.

```bash
npm install
npm run dev
```

Abrir http://localhost:3000.

## Verificación

```bash
npm run lint
npm run typecheck
npm run build
```

La primera instalación debe generar package-lock.json, que debe añadirse al repositorio antes del cierre. A partir de ese momento usar npm ci.

## Arquitectura

- app/: rutas y composición.
- src/features/: componentes y datos organizados por funcionalidades.
- src/shared/: componentes compartidos.
- docs/: alcance, diseño y arquitectura.

Sin backend, base de datos ni autenticación.

## Estado

V1.0 — implementación inicial; compilación y pruebas pendientes. Catálogo vacío hasta finalizar proyectos. CV pendiente de seleccionar y aprobar para publicación.

## Documentación

- [Alcance](docs/scope-v1.md)
- [Diseño](docs/design-v1.md)
- [Arquitectura](docs/architecture-v1.md)

## Licencia

MIT.
