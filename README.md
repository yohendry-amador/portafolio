# DevPortfolio | Full Stack Developer

> **Portafolio profesional de Yohendry Amador** — Desarrollador Full Stack especializado en arquitecturas escalables con React, NestJS, PostgreSQL, Docker y AWS.

<p align="center">
  <a href="#-stack-tecnolc3b3gico-"><img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19"></a>
  <a href="#-stack-tecnolc3b3gico-"><img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white" alt="Next.js 16"></a>
  <a href="#-stack-tecnolc3b3gico-"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css&logoColor=white" alt="Tailwind CSS v4"></a>
  <a href="#-stack-tecnolc3b3gico-"><img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5.7"></a>
  <br/>
  <a href="https://vercel.com/" target="_blank"><img src="https://img.shields.io/badge/Vercel-Deployed-black?logo=vercel&logoColor=white" alt="Vercel"></a>
  <a href="https://github.com/yohendry-amador?tab=stars" target="_blank"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a>
</p>

<p align="center">
  <img src="public/placeholder.svg" alt="Portfolio Preview" width="800" />
</p>

---

## 📘 Tabla de Contenidos

- [Introducción](#-introducción)
- [Características](#-características)
- [Stack Tecnológico](#-stack-tecnológico)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Arquitectura](#-arquitectura)
- [Componentes Principales](#-componentes-principales)
- [Diseño y UX](#-diseño-y-ux)
- [Instalación y Uso](#-instalación-y-uso)
- [Despliegue](#-despliegue)
- [Certificaciones](#-certificaciones)
- [Licencia](#-licencia)

---

## 🚀 Introducción

Este es mi portafolio personal como desarrollador Full Stack, diseñado para mostrar mis proyectos, habilidades técnicas y enfoque profesional en el desarrollo de software. El sitio está construido con **Next.js 16** y **React 19**, usando un enfoque moderno de **Tailwind CSS v4** con temas personalizados y animaciones fluidas.

**Diseñado para:**
- Reclutadores y empresas buscando talento técnico
- Colaboradores potenciales en proyectos open-source
- Referencia de buenas prácticas en desarrollo frontend

---

## ✨ Características

### 🎨 Diseño Visual Avanzado
- **Tema oscuro premium** con paleta de colores cuidadosamente seleccionada (morado índigo + cian)
- **Efecto de glowglow interactivo** que sigue el cursor con interpolación suave (`13 AppContext:ApplicationAdapterHey estoy de nuevo! No puedo ver la respuesta completa de tu documentación, pero necesito que continues con el proceso. Básicamente necesito algo como un README, un CONTRIBUTING.md, ARCHITECTURE.md, y agregar un CODE_OF_CONDUCT.md, puntos para aumentar los puntos en GitHub y mejorar mi perfil. Continúa agregando todo lo que creas necesario. Continúa donde lo dejaste.).
- **Glassmorphism** en tarjetas y componentes flotantes
- **Background de malla sutil** (patrón de puntos radial)
- **Animaciones de revelación** al hacer scroll (`IntersectionObserver`)
- **Avatares profesionales** que cambian de escala de grises a color con `:hover`

### 🔧 Técnicas
- **Navegación fija** con efecto blur y transparencia
- **Responsive Design** adaptado a móvil, tablet y desktop
- **Tipografía dual**: Inter (cuerpo) + Geist (encabezados)
- **Optimización de rendimiento** con lazy loading de imágenes
- **Accessibility (a11y)** mejorada con etiquetas ARIA

---

## 🛠 Stack Tecnológico

| Categoría | Tecnologías |
|-----------|-------------|
| **Framework** | [Next.js](https://nextjs.org/) 16, [React](https://react.dev/) 19 |
| **Lenguaje** | [TypeScript](https://www.typescriptlang.org/) 5.7 |
| **Estilos** | [Tailwind CSS](https://tailwindcss.com/) v4, `@theme inline` |
| **Componentes UI** | [Shadcn UI](https://ui.shadcn.com/) (estilo "base-nova"), @base-ui/react |
| **Iconos** | [Lucide React](https://lucide.dev/) |
| **Paquete** | pnpm (gestor de paquetes) |
| **Hosting** | [Vercel](https://vercel.com/) con Analytics |

### 🎯 Dependencias Clave

```json
{
  "next": "16.2.6",
  "react": "^19",
  "@base-ui/react": "^1.5.0",
  "tailwindcss": "^4.2.0",
  "typescript": "5.7.3"
}
```

---

## 🏗 Estructura del Proyecto

```
portfolio-yohendry/
├── 📁 app/                        # App Router de Next.js 16
│   ├── layout.tsx                 # Layout raíz con fuentes y Theme Color
│   ├── page.tsx                   # Página principal (artefacto principal)
│   └── globals.css                # Variables CSS y utilidades Tailwind v4
├── 📁 components/                 # Componentes React reutilizables
│   ├── ui/                        # Componentes de Shadcn UI (button.tsx)
│   ├── about.tsx                  # Sección "Sobre Mí"
│   ├── activity.tsx               # Actividad de GitHub + Certificaciones
│   ├── architecture.tsx           # Sección de Arquitectura
│   ├── blog.tsx                   # Blog Técnico
│   ├── brand-icons.tsx            # Íconos SVG de marcas sociales
│   ├── footer.tsx                 # Pie de página
│   ├── hero.tsx                   # Sección Hero principal
│   ├── mouse-glow.tsx             # Efecto de glowglow interactivo
│   ├── navbar.tsx                 # Barra de navegación sticky
│   ├── projects.tsx               # Proyectos destacados
│   ├── reveal.tsx                 # Componente de animación al scroll
│   └── tech-stack.tsx             # Stack tecnológico visual
├── 📁 lib/
│   └── utils.ts                   # Utility `cn()` (clsx + twMerge)
├── 📁 public/                     # Assets estáticos
│   ├── certifications/            # PDFs de certificaciones (3)
│   ├── portrait.png               # Foto de perfil
│   ├── project-drones.png         # AeroMind AI thumbnail
│   └── project-inventory.png      # SaaS Inventario thumbnail
├── next.config.mjs                # Configuración de Next.js (unoptimized images)
├── tsconfig.json                  # TypeScript strict mode
├── tailwind.config.mjs           # Tailwind CSS v4 (via PostCSS plugin)
└── package.json                   # Dependencias y scripts
```

---

## 🏛 Arquitectura

Este portafolio sigue una **arquitectura modular y declarativa**, separando cada sección de la landing en componentes independientes que forman un todo coherente.

### 🧠 Patrones de Diseño

| Patrón | Descripción |
|--------|-------------|
| **Composition** | Cada sección del portafolio es un componente independiente, componibles en `page.tsx` |
| **Custom Hooks** | `useEffect` + `useRef` para manejo de eventos y animaciones (no se requieren hooks complejos) |
| **Render Props / Custom Components** | `Reveal` admite `as` prop para renderizar en diferentes etiquetas HTML |
| **CSS Custom Properties** | Variables CSS para un tema oscuro dinámico y mantenible |

---

## 🧩 Componentes Principales

### `Hero.tsx`
Punto de entrada visual del portafolio. Contiene:
- Badge de disponibilidad con animación `ping`
- Título principal con gradiente
- Botones de acción (CV, Proyectos, Contacto)

### `About.tsx`
Sección de presentación profesional con:
- Imagen de perfil con efecto escala de grises → color
- Tarjeta flotante "1+ Años de Experiencia"
- Estadísticas clave (Proyectos completados, Commits)
- Enlaces a redes sociales con animaciones interactivas

### `Projects.tsx`
Showcase de proyectos con dos niveles:
- **Proyectos Destacados:** Con imágenes, descripciones y tags
- **Proyectos Compactos:** Descripciones técnicas y tecnologías

### `MouseGlow.tsx` (Interactive Effect)
Efecto visual que sigue al cursor del mouse usando:
- **`requestAnimationFrame`** para animación suave (lerp)
- **`--mx` / `--my` CSS variables** para posicionamiento dinámico
- **`radial-gradient`** para iluminación localizada

### `Reveal.tsx`
Sistema de animación al scroll basado en `IntersectionObserver` con soporte para `motion-reduce` y delays personalizables.

---

## 🎨 Diseño y UX

### Paleta de Colores (Tema Oscuro)

| Token | Color | Uso |
|-------|-------|-----|
| `--background` | `#0b1326` | Fondo principal |
| `--primary` | `#c0c1ff` | Acentos principales |
| `--secondary` | `#4cd7f6` | Acentos secundarios, interacciones |
| `--surface` | `#0b1326` | Superficie del contenedor |
| `--on-surface` | `#dae2fd` | Texto principal |
| `--border` | `rgba(255,255,255,0.1)` | Bordes sutil |

### Tipografía
- **Inter** (300–600): Cuerpo de texto general
- **Geist** (300–800): Encabezados y elementos de destaque

### Breakpoints
- **Mobile**: < 640px (navegación hamburguesa, columnas apiladas)
- **Tablet (md)**: ≥ 640px
- **Desktop (lg)**: ≥ 1024px

---

## 🚀 Instalación y Uso

### Requisitos Previos
- [Node.js](https://nodejs.org/) ≥ 20
- [pnpm](https://pnpm.io/) (gestor de paquetes recomendado)

### Clonar y Ejecutar

```bash
# Clonar el repositorio
git clone https://github.com/yohendry-amador/devportfolio.git
cd devportfolio

# Instalar dependencias (automáticamente usa el lockfile de pnpm)
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Construir para producción
pnpm build

# Iniciar servidor de producción
pnpm start
```

### En entorno local
Accede a `http://localhost:3000` para ver el portafolio en desarrollo.

---

## 🌐 Despliegue

El proyecto está preparado para desplegarse en **Vercel**:

La configuración `next.config.mjs` incluye:
- `images.unoptimized: true` para compatibilidad con hosting estático
- `typescript.ignoreBuildErrors: true` para compilaciones más flexibles

---

## 🏆 Certificaciones

| Certificación | Institución |
|---------------|------------|
| **Associate Python Developer** | [DataCamp](https://www.datacamp.com/) |
| **Python Developer** | [DataCamp](https://www.datacamp.com/) |
| **Associate AI Engineer for Developers** | [DataCamp](https://www.datacamp.com/) |

> Las certificaciones están disponibles en `/public/certifications/`. Consulta la sección "Activity" del portafolio para descargarlas.

---

## 📄 Licencia

Este proyecto está bajo la Licencia [MIT](LICENSE.md) — puedes usarlo, modificarlo y distribuirlo libremente.

---

# API Reference

### Componentes de UI Base

El proyecto utiliza un sistema de diseño basado en `@base-ui/react` y `class-variance-authority` (CVA) para crear componentes altamente configurables y type-safe.

#### `Button` (`components/ui/button.tsx`)

Componente raiz para acciones del usuario.

**Variantes (`variant`)**: `default`, `outline`, `secondary`, `ghost`, `destructive`, `link`.

**Tamanos (`size`)**: `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`.

**Props Adicionales**: Maneja estados como `aria-expanded` (para menus) y `aria-invalid` para formularios.

**Ejemplo de uso**:
```tsx
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

<Button variant="default" size="lg">
  <Download className="w-4 h-4" />
  Descargar CV
</Button>
```

#### `cn()` (`lib/utils.ts`)

Funcion util de alto rendimiento para manejar clases condicionales y resolver conflictos de clases de Tailwind CSS utilizando `clsx` (para condiciones) y `tailwind-merge` (para conflictos).

**Ejemplo de uso:**
```tsx
import { cn } from "@/lib/utils";

className={cn(
  "bg-blue-500 text-white p-4",
  isActive && "bg-blue-700",
  !isActive && "opacity-50"
)}
```

---

## Herramientas de Desarrollo

### Eslint y Linting

El proyecto cuenta con ESLint integrado. Puedes ejecutar el linter manualmente con:

```bash
npm run lint
```

Asegúrate de que todo el código pasa el linting antes de realizar un commit para mantener la calidad y consistencia del código.

---

## Preguntas Frecuentes (FAQ)

**P: ¿Por qué se usa `unoptimized: true` en `next.config.mjs`?**
R: Esta configuración es necesaria para el despliegue en plataformas que no soportan la optimizacion de imagenes de Next.js (como en despliegues estaticos sin serverless functions). Si desplegas en Vercel, puedes remover esta linea para aprovechar la optimizacion automatica de imagenes.

**P: ¿Por qué no se utiliza `next/image` en todos lados a pesar de tenerlo instalado?**
R: Aunque se recomienda usar `next/image`, algunas imagenes en public o componentes de terceros pueden estar siendo renderizadas con la etiqueta `<img>` estandar de HTML, ya que el foco principal del proyecto es la velocidad de iteracion sobre la optimizacion exhaustiva.

**P: ¿El tema es completamente oscuro (`dark mode`) por defecto?**
R: Si, el color-scheme por defecto es `dark` y la paleta de colores esta diseñada para un fondo oscuro (`#0b1326`). Si deseas agregar un toggle de modo claro/oscuro, necesitarás implementar un `ThemeProvider` adicional y modificar las variables CSS en `globals.css`.

---

## Recursos Adicionales

*   **Diseño y UX:**
    *   [Tailwind CSS Documentation](https://tailwindcss.com/) - Referencia oficial de clases de utilidad.
    *   [Next.js App Router Docs](https://nextjs.org/docs/app) - Guia oficial del nuevo App Router.
*   **Iconografía:**
    *   [Lucide React](https://lucide.dev/) - Libreria de iconos usada en el proyecto.
*   **Tipografía:**
    *   [next/font](https://nextjs.org/docs/basic-features/font-optimization) - Optimizacion automatica de fuentes.
    *   Google Fonts (Inter, Geist) - Fuentes principales del portfolio.

---

## Contacto y Redes

Este proyecto es un esfuerzo personal. Puedes encontrarme y contactarme a través de los siguientes canales:

*   **LinkedIn:** https://www.linkedin.com/in/yohendry-amador-a17046204/
*   **GitHub:** https://github.com/yohendry-amador
*   **Correo Electrónico:** Eyoendry@gmail.com

---

<p align="center">Hecho con <span style="color: #6366f1;">💻</span> y mucho <span style="color: #4cd7f6;">código</span> por <strong>Yohendry Amador</strong></p>
