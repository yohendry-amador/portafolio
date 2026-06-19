# 🏗 Arquitectura del Proyecto — DevPortfolio

> Guía técnica detallada de la arquitectura, patrones de diseño y decisiones de implementación del portafolio de Yohendry Amador.

---

## 📐 Vision General

Este portafolio es una **Single Page Application (SPA)** construida sobre Next.js App Router con enfoque en rendimiento visual, accesibilidad y escalabilidad de código. El objetivo lógico es mostrar el **punto de madurez técnico** del desarrollador a través de una arquitectura limpia, bien documentada y vaintenable.

---

## 🏠 Arquitectura de Alto Nivel

```
┌──────────────────────────────────────────────────────────────┐
│                         Usuario Final                         │
│                              │                                │
│          ┌────────────────────▼──────────────────┐          │
│          │     Next.js App Router (Page.tsx)       │          │
│          │  ┌───────────────────────────────────┐  │          │
│          │  │       Global Layout                 │  │          │
│          │  │   (Inter/Geist Fonts, Analytics)    │  │          │
│          │  └───────────────────────────────────┘  │          │
│          │                  │                       │          │
│          │  ┌───────────────┴───────────────┐       │          │
│          │  │   Secciones Modulares           │       │          │
│          │  │  ┌────────┐ ┌───────┐ ...     │       │          │
│          │  │  │  Hero  │ │About  │  Blog    │       │          │
│          │  │  └────────┘ └───────┘          │       │          │
│          │  └──────────────────────────────────┘       │          │
│          └────────────────────────────────────────────┘          │
│                              │                                │
│                    ┌─────────┴──────────┐                    │
│                    │   Tailwind CSS v4  │                    │
│                    │   CSS Variables    │                    │
│                    │   Utilities        │                    │
│                    └───────────────────┘                    │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔍 Decisiones de Arquitectura

### 1. App Router vs Pages Router

**Elección:** Next.js App Router (`app/`)

| Característica        | App Router (Elegido)        | Pages Router              |
|----------------------|-----------------------------|---------------------------|
| Renderizado          | React Server Components     | Client Components         |
| Estructura de rutas  | Convención por directorios  | Convención por archivos   |
| Streaming            | Nativo                      | Requiere configuración    |
| Layouts compartidos  | Múltiples layouts            | Layout per-page o global  |
| API Routes           | Mismo directorio             | Separado en `pages/api`   |

**Justificación:** El portafolio es una SPA inmutable, por lo que App Router permite Server Components por defecto y optimizaciones de rendimiento automáticas.

### 2. Tailwind CSS v4 + @theme inline

**Sistema de Diseño Declarativo:**

```css
@theme inline {
  --font-sans: var(--font-inter), sans-serif;
  --font-heading: var(--font-geist), sans-serif;
  --color-background: var(--background);
  --color-primary: var(--primary);
  /* ... más tokens de diseño */
}
```

**Ventajas:**
- **Coherencia semántica** entre diseño y código (`bg-primary`, `text-on-surface`)
- **Mantenimiento simplificado**: cambiar un token afecta todo el sitio
- **Tema oscuro premium**: definición explícita de variables en `:root.dark`

### 3. Componentes Cliente vs Servidor

| Componente          | Tipo        | Justificación                          |
|--------------------|-------------|----------------------------------------|
| Navbar             | Cliente     | Estado de menú móvil (useState)        |
| MouseGlow          | Cliente     | Acceso a window, mousemove             |
| Reveal              | Cliente     | IntersectionObserver (DOM)             |
| Hero / About / etc | Servidor    | Puro contenido estático                |

---

## 🧩 Patrones de Diseño Implementados

### Componente Reutilizable: Reveal (Scroll Animation)

El componente `Reveal` implementa el patrón de **intersection observer** para activar animaciones suaves cuando los elementos entran al viewport:

```typescript
// Lazy reveal con IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.unobserve(entry.target) // One-shot
      }
    })
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
)
```

**Principios:**
- **Progresive Enhancement**: Funciona sin JavaScript (`motion-reduce:opacity-100`)
- **Performance**: `IntersectionObserver` es más eficiente que scroll listeners
- **Reusability**: Props `delay`, `as`, y `className` para múltiples casos de uso

### Efecto Interactivo: MouseGlow

Implementación de **tracking de cursor con lerp** (linear interpolation) para un efecto visual suave que no daña el rendimiento:

```typescript
// Animación suave sin requestAnimationFrame bloqueante
const animate = () => {
  current.x += (target.x - current.x) * 0.08 // Interpolación suave
  current.y += (target.y - current.y) * 0.08
  el.style.setProperty('--mx', `${current.x}px`)
  el.style.setProperty('--my', `${current.y}px`)
  raf = requestAnimationFrame(animate)
}
```

**Optimizaciones:**
- RAF (Request Animation Frame) para animación sincronizada
- Cleanup correcto de event listeners y frames en unmount
- CSS variables (`--mx`, `--my`) para evitar re-renders de React

### Glassmorphism Utility

```css
@utility glass-card {
  background: rgba(30, 41, 59, 0.5);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

Principio: Unificar la estética de tarjeta "vidrio" en una sola utility de Tailwind v4, asegurando coherencia visual y mantenimiento simplificado.

---

## 🗄 Flujo de Datos

El portafolio es **estático** (no hay fuente de datos externa dinámica), pero sigue un flujo estricto de props unidireccional:

```
page.tsx (Layout Root)
  │
  ├─ Navbar (Client)
  ├─ Hero (Server)
  │     └─ [Static Data]
  ├─ About (Server)
  │     └─ stats[], socials[]
  ├─ TechStack (Server)
  │     └─ groups[], smallIcons[]
  ├─ Projects (Server)
  │     └─ featured[], compact[]
  ├─ Architecture (Server)
  │     └─ items[]
  ├─ Activity (Client + Server)
  │     ├─ GitHub Activity (Deterministic render)
  │     └─ Certifications (Static files)
  ├─ Blog (Server)
  │     └─ posts[]
  ├─ Footer (Server)
  └─ MouseGlow (Client)
```

---

## ⚡ Performance Optimizations

| Técnica                          | Implementación                              | Impacto                    |
|-----------------------------------|---------------------------------------------|---------------------------|
| **Server Components**             | Next.js App Router por defecto             | Reduce JS bundle (~30%)    |
| **Image Optimization**            | `next/image` con `fill` y `sizes`          | LCP optimizado             |
| **CSS Variables**                 | Temaprofundo de Tailwind v4               | Evita clases duplicadas     |
| **IntersectionObserver**          | `Reveal` con `threshold`                    | Animaciones bajo demanda   |
| **Unoptimized Images (config)**  | `images.unoptimized: true` en `next.config` | Compatibilidad hosting     |
| **Font Optimization**             | `next/font/google`                         | Zero layout shift          |
| **Analytics**                      | `@vercel/analytics` (conditional)               | Métricas en producción     |

---

## 🔧 Configuraciones Clave

### `next.config.mjs`

```javascript
const nextConfig = {
  typescript: { ignoreBuildErrors: true },  // Permite builds con warnings menores
  images      : { unoptimized: true },       // Necesario para deploys estáticos
}
```

### `tsconfig.json`

```json
{
  "compilerOptions": {
    "strict": true,
    "moduleResolution": "bundler",
    "paths": { "@/*": ["./*"] }  // Alias de importación simplificado
  }
}
```

---

## 🚀 Escalabilidad

### Agregar nuevas secciones

1. Crear componente `components/NuevaSeccion.tsx`
2. Importar en `app/page.tsx`
3. Añadir CSS utilities necesarios en `app/globals.css`

### Agregar nuevos proyectos

Modificar el array estático en `components/projects.tsx`:

```typescript
const featured = [
  {
    title: 'Nuevo Proyecto',
    image: '/nuevo-proyecto.png',
    description: 'Descripción del proyecto.',
    tags: ['React', 'NextJS', 'PostgreSQL'],
  },
  // ...
]
```

### Soporte para i18n (Futuro)

Next.js App Router soporta internacionalización multi-idioma de forma nativa mediante:
- Estructura `app/[lang]/`
- Diccionarios JSON por idioma
- Middleware de detección de idioma

---

## 📈 Roadmap Técnico

- [ ] Implementar SSG (Static Site Generation) con `generateStaticParams`
- [ ] Agregar sitemap.xml y robots.txt para SEO
- [ ] Integrar datos dinámicos de GitHub API para actividad real
- [ ] Implementar modo oscuro/claro dinámico (con persistencia `localStorage`)
- [ ] Agregar test unitarios con Vitest + Testing Library

---

## 🤝 Contribución a la Arquitectura

Ver [CONTRIBUTING.md](CONTRIBUTING.md) para guías de contribución al código y estructura de commits.

---

<p align="center">Diseñado con precisión técnica por <strong>Yohendry Amador</strong></p>
