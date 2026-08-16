# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal developer portfolio (Vite + React + TypeScript + Tailwind CSS v4). No backend, no database — every piece of dynamic content comes from static data files in `src/data/`. The full design/content brief this project was built from is preserved below, under "Original project brief" — it's the source of truth for tone, palette, and section requirements.

**`src/data/projects/projects.json` holds real projects**, not placeholders — screenshots live in `src/assets/images/projects/`. `src/data/profile.ts` (name, bio, experience, links) has been edited with real info too; treat both as live content, not samples, unless told otherwise.

## Commands

```
npm run dev       # start Vite dev server (http://localhost:5173)
npm run build     # tsc -b (typecheck via project references) + vite build
npm run lint      # eslint .
npm run preview   # preview the production build
```

There is no test suite configured.

## Architecture

**Data-driven sections, no hardcoded copy in components.** Every section component (`src/components/<Section>/`) reads from `src/data/profile.ts` (name, title, typewriter roles, bio, "why work with me" bullets, tech stack by category, experience timeline, soft skills, social links) or `src/data/projects/projects.json` (via the typed wrapper `src/data/projects/index.ts`). To change site content, edit these data files — not the components.

**`projects.json` schema** (`src/data/projects/index.ts` has the `Project` type): `eyebrow`, `description` (short), `longDescription`, `role`, `stack: string[]`, `features: string[]` (first-person specific bullets — "Desarrollé el módulo de autenticación JWT...", not "Participé en..."), `images: string[]`, `github`/`demo` (empty string, not omitted, when a link doesn't apply — components check for truthiness before rendering the button), `year`.

**Asset resolution (`src/lib/assets.ts`)**: `projects.json` stores bare filenames, not import paths, so the JSON can stay plain data. `resolveAsset(filename)` uses `import.meta.glob` over `src/assets/{images,gifs}/**/*` to map a filename to its bundled Vite URL. When adding a new project image, drop the file under `src/assets/images/projects/` — no code changes needed, just reference the same filename in the JSON. `ProjectCard`/`ProjectModal` map `images.map(resolveAsset).filter(Boolean)` before handing the array to `<Carousel>`.

**Project image carousel (`src/components/ui/Carousel.tsx`)**: GSAP-driven (`@gsap/react`'s `useGSAP`, scoped to the carousel's own container ref), crossfades between absolutely-stacked slides on index change. Prev/next buttons, dot indicators, and pointer-drag swipe (works on touch) are all built in; `autoPlay` is used on `ProjectCard` (pauses on hover) and left off in `ProjectModal` (manual navigation). This is the one place GSAP is used — the rest of the site's scroll-reveal animation still runs on Framer Motion (`<Reveal>`, below); don't mix the two within the same component.

**Shared animation system**: `src/lib/animations.ts` exports Framer Motion variants (`fadeUp`, `fadeIn`, `scaleIn`, `staggerContainer`) and `withDelay()`. `src/components/ui/Reveal.tsx` wraps `react-intersection-observer`'s `useInView` + `framer-motion` so every section fades in on scroll consistently. Use `<Reveal>` for new scroll-triggered content instead of writing bespoke `useInView`/`motion.div` boilerplate. Note: Framer Motion variant-level `transition` overrides the component's `transition` prop entirely (not merged), which is why delays are baked into the variant via `withDelay` rather than passed as a prop.

**UI primitives** (`src/components/ui/`): `Container`, `SectionTitle`, `Badge`, `Button` (variants: primary/outline/ghost; polymorphic — renders `<a>` when given `href`, otherwise `<button>`), `GlassCard`, `Carousel`. Reuse these instead of duplicating Tailwind class strings for cards/buttons.

**No router.** Single page, anchor-based navigation (`#hero`, `#about`, `#skills`, `#projects`, `#contact`). `src/hooks/useScrollSpy.ts` highlights the active nav link based on scroll position; `src/hooks/useLockBodyScroll.ts` locks body scroll while the project modal is open.

**Path alias**: `@/*` → `src/*` (configured in both `vite.config.ts` and `tsconfig.app.json`).

## Design system quick reference

- Palette: background `slate-950`, cards `slate-900`, text `white`/`slate-300`/`slate-400`, primary `indigo-500`, secondary `cyan-400`, accent `emerald-400` — all default Tailwind colors, no custom theme colors needed.
- Font: Inter (400/500/600/700), self-hosted via `@fontsource-variable/inter`, set as `--font-sans` in `src/styles/index.css`.
- Motion should stay subtle — fades, slides, soft scale, gentle hover lift/glow. Never exaggerated.

## Known deviations from the brief's stack list

- **`react-parallax-tilt`** instead of "React Tilt" (largely unmaintained) — used in `ProjectCard`.
- **`react-icons`** (Simple Icons set) added for tech-brand badges in `Skills.tsx`; Lucide has no brand logos. Note: `react-icons/si` has no VS Code icon (trademark policy) — that one badge falls back to a generic Lucide icon (`Code2`).
- **`react-countup`** omitted — nothing in the layout calls for numeric stat counters.
- **GSAP** (`gsap` + `@gsap/react`) added, scoped to `Carousel.tsx` only — not in the brief's stack list. Swiper was removed entirely (it's what the brief names for galleries) since the custom carousel replaced its one use site.
- Footer year is computed (`new Date().getFullYear()`), not hardcoded.
- Project screenshots in `src/assets/images/projects/` are unoptimized source PNGs (some 1MB+) — no image pipeline is wired up yet; worth compressing or adding `vite-imagetools` before this ships.

---

## Original project brief

# Portfolio Web - Desarrollador Full Stack Junior

## Objetivo

Desarrolla un portafolio profesional moderno que transmita confianza, calidad técnica y atención al detalle.

Este sitio debe responder rápidamente las siguientes preguntas que un reclutador se hace:

- ¿Quién es este desarrollador?
- ¿Qué tecnologías domina?
- ¿Qué tan bien diseña interfaces?
- ¿Qué tan bien estructura código?
- ¿Los proyectos son reales?
- ¿Qué aportó exactamente en cada proyecto?
- ¿Me gustaría entrevistarlo?

El sitio debe verse como el portafolio de alguien listo para incorporarse a un equipo de desarrollo profesional.

No utilizar backend ni base de datos.

Toda la información dinámica provendrá de un archivo JSON.

---

# Stack

- React + Vite
- Typescript
- TailwindCSS
- Framer Motion
- Lucide Icons
- React Intersection Observer
- React CountUp (opcional)
- React Type Animation
- React Tilt (para tarjetas)
- SwiperJS para galerías

---

# Diseño

Inspiración:

Apple
Linear
Vercel
Raycast
Stripe
Aceternity UI

El diseño debe ser minimalista.

Mucho espacio en blanco.

Bordes redondeados.

Sombras suaves.

Glassmorphism ligero.

Gradientes muy discretos.

Animaciones elegantes.

Nada exagerado.

Todo debe sentirse premium.

---

# Paleta

Background

slate-950

Cards

slate-900

Texto

white
slate-300
slate-400

Color principal

indigo-500

Color secundario

cyan-400

Accent

emerald-400

---

# Tipografía

Inter

Pesos

400
500
600
700

---

# Layout

Navbar fija

Hero

Sobre mí

Tecnologías

Experiencia

Proyectos

Soft Skills

Contacto

Footer

Todo debe tener animaciones al aparecer.

---

# Navbar

Siempre visible.

Contiene:

Inicio

Sobre mí

Tecnologías

Proyectos

Contacto

Botón CV

Al hacer scroll

background blur

shadow

transición suave

---

# Hero

Debe ocupar toda la pantalla.

Contiene

Foto profesional

Nombre

Cargo

Ejemplo

Desarrollador Full Stack Junior

Animación typewriter

Ejemplo

React Developer

Backend Developer

Problem Solver

Clean Code Enthusiast

Botones

Ver proyectos

Descargar CV

Redes

GitHub

LinkedIn

Correo

Animaciones con Framer Motion.

---

# Sobre mí

No escribir texto genérico.

Debe transmitir personalidad.

Debe incluir:

Quién soy

Qué disfruto programando

Cómo trabajo

Qué busco profesionalmente

Qué valores tengo

Debe existir una tarjeta llamada

¿Por qué trabajar conmigo?

Con puntos como

Aprendo rápido

Me adapto fácilmente

Comunicación clara

Responsabilidad

Curiosidad

Trabajo en equipo

Autonomía

---

# Tecnologías

Mostrar como badges animados.

Separar

Frontend

Backend

Bases de datos

Herramientas

Ejemplo

React

Typescript

Javascript

Node

Express

Nest

Laravel

PHP

Python

PostgreSQL

MySQL

MongoDB

Git

Docker

Figma

VSCode

Cada badge debe tener

Icono

Nombre

Hover elegante

---

# Experiencia

Aunque no exista experiencia laboral formal.

Mostrar

Experiencia académica

Proyectos freelance

Aprendizaje autodidacta

Cursos

Bootcamps

Con timeline vertical.

---

# Proyectos

La sección más importante.

Toda la información debe cargarse desde

/projects/projects.json

Ejemplo de estructura

```json
[
  {
    "id":1,
    "title":"Sistema de Inventario",
    "image":"inventario.webp",
    "gifs":[
      "inventario1.gif",
      "inventario2.gif"
    ],
    "description":"Desarrollé el módulo completo de autenticación, CRUD de productos y dashboard administrativo.",
    "technologies":[
      "React",
      "Node",
      "Express",
      "MySQL"
    ],
    "github":"https://...",
    "demo":"https://..."
  }
]
```

---

Cada proyecto debe mostrarse como una tarjeta premium.

Debe contener

Imagen principal

Nombre

Tecnologías

Descripción corta

Botón

Ver más

---

Al abrir un proyecto

Debe aparecer un modal elegante.

Dentro del modal mostrar

Imagen principal

Dos GIFs funcionando automáticamente

Descripción completa

Mi aporte específico

Tecnologías

Botón GitHub

Botón Demo

Cerrar

Animación con Framer Motion.

---

# Muy importante

Como reclutador quiero saber

¿Qué hizo exactamente el candidato?

No quiero leer

"Participé en..."

Quiero leer

"Desarrollé el sistema de autenticación JWT"

"Diseñé el dashboard administrativo"

"Implementé el consumo de APIs"

"Optimicé consultas SQL"

"Construí la arquitectura frontend"

Es decir

Cada proyecto debe destacar claramente el aporte del desarrollador.

---

# Soft Skills

Mostrar tarjetas.

Ejemplo

Comunicación

Trabajo en equipo

Resolución de problemas

Aprendizaje continuo

Responsabilidad

Pensamiento analítico

Cada tarjeta con

Icono

Animación hover

---

# Contacto

Formulario sin backend.

Campos

Nombre

Correo

Mensaje

Al enviar

Mostrar

"Actualmente este formulario es demostrativo."

Debajo

Botones

GitHub

LinkedIn

Correo

WhatsApp

---

# Footer

Nombre

2026

Hecho con React + Tailwind

---

# Animaciones

Toda la página debe sentirse viva.

Utilizar

Framer Motion

Fade

Slide

Scale

Blur Reveal

Hover

Cards levantándose

Botones con glow

Navbar dinámica

Parallax muy ligero

Animaciones al hacer scroll

Nunca exageradas.

Priorizar elegancia.

---

# Responsive

Mobile First

Tablet

Desktop

UltraWide

Sin desbordamientos.

---

# Accesibilidad

Alt en imágenes

Contraste AA

Focus visible

Navegación con teclado

Semántica HTML

---

# Rendimiento

Lazy Loading

Componentes reutilizables

Memoización cuando aplique

Optimizar imágenes

Code Splitting

No cargar GIFs hasta abrir el modal.

---

# Estructura

src/

components/

Navbar

Hero

About

Skills

Experience

Projects

ProjectCard

ProjectModal

SoftSkills

Contact

Footer

ui/

hooks/

data/

projects/

projects.json

assets/

images/

gifs/

styles/

App.tsx

---

# Calidad del código

Seguir principios

SOLID

DRY

KISS

Componentes pequeños

Tipado completo con Typescript

Props tipadas

Evitar código duplicado.

---

# Experiencia de Usuario

El usuario nunca debe sentirse perdido.

Siempre debe existir feedback visual.

Hover

Loading

Animaciones

Scroll suave

Microinteracciones

Estados vacíos

Transiciones fluidas.

---

# Objetivo Final

Al terminar el portafolio, un reclutador debe pensar:

"Este candidato, aunque Junior, demuestra profesionalismo, criterio de diseño, buenas prácticas y sabe explicar claramente el valor de su trabajo."

El sitio debe transmitir confianza, organización, atención al detalle y pasión por el desarrollo de software.
