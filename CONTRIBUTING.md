# 🤝 Guía de Contribución — DevPortfolio

> Gracias por tu interés en mejorar este proyecto. Este documento establece las reglas y flujos de trabajo para contribuir al portafolio de Yohendry Amador.

---

## Código de Conducta

Este proyecto se adhiere al [Contributor Covenant](CODE_OF_CONDUCT.md). Por favor, sé respetuoso y constructivo en tus interacciones.

---

## Requisitos Previos

- **Node.js** >= 20
- **pnpm** >= 8 (recomendado)

---

## Flujo de Trabajo

### 1. Clonar el Repositorio

```bash
git clone https://github.com/yohendry-amador/devportfolio.git
cd devportfolio
```

### 2. Instalar Dependencias

```bash
pnpm install
```

### 3. Ejecutar en Desarrollo

```bash
pnpm dev
# Accede a http://localhost:3000
```

### 4. Verificar Código

```bash
pnpm lint
```

---

## Estructura de Ramas

```
main              <- Rama principal (producción)
  │
  ├── feature/    <- Nuevas funcionalidades
  ├── fix/        <- Correcciones de bugs
  ├── docs/       <- Actualizaciones de documentación
  └── style/      <- Cambios de estilo o UI
```

### Ejemplo de Flujo

```bash
# Crear rama
git checkout -b feature/seo-optimization

# Commit con mensaje descriptivo
git add .
git commit -m "feat: add sitemap.xml and robots.txt for SEO"

# Subir rama
git push origin feature/seo-optimization

# Crear Pull Request en GitHub
```

---

## Commits Convencionales

Utilizamos [Conventional Commits](https://www.conventionalcommits.org/) para mantener el historial limpio.

| Tipo     | Descripción                          | Ejemplo                                  |
|----------|--------------------------------------|------------------------------------------|
| feat     | Nueva funcionalidad                  | `feat: add dark mode toggle`             |
| fix      | Corrección de bug                    | `fix: resolve mobile menu overlay`       |
| docs     | Cambios en documentación             | `docs: update README with setup steps`   |
| style    | Cambios de estilo (formateo, CSS)    | `style: adjust padding on hero section`  |
| refactor | Refactorización sin cambiar lógica   | `refactor: extract animation logic`      |
| perf     | Mejoras de rendimiento               | `perf: optimize image loading`           |
| chore    | Tareas de mantenimiento              | `chore: update dependencies`             |

---

## Estándares de Código

### TypeScript

- Tipado estricto (`strict: true`)
- Preferir `interface` sobre `type` para props
- Retorno explícito en funciones públicas

### React

- Server Components por defecto
- `'use client'` solo cuando se requiera interacción
- Props con JSDoc para claridad

### Tailwind CSS

- Preferir utility classes personalizadas
- Usar CSS variables para consistencia semántica
- `@utility` para patrones repetidos (ej: `glass-card`)

---

## Templates de Issues

### Reportar Bug
```markdown
**Descripción:**

**Pasos para reproducir:**
1. ...

**Comportamiento esperado:**

**Entorno:**
- OS: 
- Navegador: 
```

### Solicitar Feature
```markdown
**Descripción:**

**Beneficios:**

**Implementación sugerida:**
```

---

<p align="center">Hecho con <span style="color: #6366f1;">💻</span> y mucho <span style="color: #4cd7f6;">código</span> por <strong>Yohendry Amador</strong></p>