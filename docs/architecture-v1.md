# P00 — Arquitectura V1.0

Estado: aprobado por el propietario el 29 de noviembre de 2026.

## Principios
Next.js App Router, React, TypeScript y Tailwind CSS. Organización por funcionalidades. Sitio estático sin backend, autenticación, base de datos ni servicios de pago. Desarrollo conjunto sin Codex.

## Estructura objetivo
```text
app/
  layout.tsx
  page.tsx
  globals.css
  projects/
    page.tsx
    [slug]/
      page.tsx
src/
  features/
    home/
      Hero.tsx
    profile/
      AboutSection.tsx
      profile.data.ts
    projects/
      ProjectCard.tsx
      ProjectList.tsx
      project.model.ts
      projects.data.ts
    technologies/
      TechnologySection.tsx
      technologies.data.ts
    experience/
      ExperienceSection.tsx
      experience.data.ts
    resume/
      ResumeLink.tsx
    contact/
      ContactSection.tsx
  shared/
    components/
      Header.tsx
      Footer.tsx
public/
  images/
  documents/
docs/
```
Crear únicamente archivos necesarios. No crear carpetas vacías por anticipado.

## Responsabilidades
- app: rutas, composición de pantallas, metadatos y estilos globales.
- features: componentes y contenido tipado de cada funcionalidad.
- shared: componentes de uso transversal.
- public: imágenes autorizadas y CV público aprobado.
- Modelos TypeScript para datos estructurados cuando corresponda; datos locales como fuente de verdad.
- No controladores, servicios ni repositorios artificiales: no hay API ni persistencia.

## Flujo
Visitante -> ruta Next.js -> componente de funcionalidad -> datos TypeScript locales -> HTML.
Preferir componentes de servidor; usar componentes cliente solo para interacción que lo requiera. No introducir gestores de estado externos.

## Proyectos
Tipo Project con slug, title, description, technologies, features, architecture y enlaces/capturas opcionales. Catálogo inicialmente vacío. Renderizar solamente entradas finalizadas y verificadas. Rutas dinámicas estáticas según los slugs disponibles, con 404 para valores desconocidos. La estrategia de build deberá probar también el catálogo vacío.

## Validación y despliegue
Instalación reproducible con lockfile, lint, comprobación TypeScript y build. Revisar navegación, responsive, enlaces y estado vacío. Despliegue previsto en Vercel Hobby para uso personal no comercial. No publicar credenciales ni archivos de CV sin revisión.
