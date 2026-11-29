# P00 — Portafolio Profesional V1.0

Estado: aprobado por el propietario el 29 de noviembre de 2026.
Objetivo: presentar competencias técnicas, trayectoria profesional y proyectos finalizados a reclutadores.

## Alcance funcional
| ID | Funcionalidad |
| --- | --- |
| M01 | Inicio: presentación y accesos principales |
| M02 | Sobre mí: perfil y formación |
| M03 | Tecnologías por especialidad |
| M04 | Catálogo de proyectos finalizados |
| M05 | Detalle de proyecto: descripción, capturas, funcionalidades, stack, código y demo |
| M06 | Experiencia profesional |
| M07 | Visualización y descarga del CV |
| M08 | Contacto profesional: GitHub, LinkedIn y correo |

## Propuesta de interfaz
- Página de inicio con navegación por secciones y páginas de detalle de proyecto.
- Estilo claro, minimalista, tipografía oscura y acentos azules.
- Diseño adaptable a móvil y escritorio, navegación por teclado y contraste legible.
- Los proyectos se incorporarán tras su cierre y verificación. Si no existen, mostrar un estado vacío honesto; no enlaces ficticios.
- El CV público se seleccionará y revisará antes de publicar; evitar datos personales innecesarios.
- Idioma inicial: español; nombres de tecnologías y repositorios en inglés.

## Arquitectura y restricciones
Next.js, React, TypeScript, Tailwind CSS; organización por funcionalidades. Contenido estático tipado, sin backend, base de datos, autenticación, servicios de pago ni Codex. No crear capas que no tengan una responsabilidad real. Despliegue previsto en Vercel.

## Criterios de aceptación
- Navegación y enlaces funcionales; enlaces a demos y repositorios solo cuando existan.
- Perfil y trayectoria coherentes con el CV aprobado.
- Interfaz usable en móvil y escritorio, sin desbordamientos.
- CV aprobado disponible para visualizar y descargar.
- Compilación, revisión de tipos y pruebas básicas satisfactorias.
- README con instrucciones, código en GitHub y despliegue público verificado.
- Cierre V1.0 sin ampliar el alcance; nuevas funciones para versiones posteriores.

## Fuera de alcance
Panel administrativo, CMS, formularios con backend, registro, roles, analítica avanzada, chatbots, animaciones complejas y proyectos simulados presentados como reales.
