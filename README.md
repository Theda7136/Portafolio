# Portafolio de Daniel Coy Muñoz

![Portafolio de Daniel Coy en escritorio y celular](docs/portada.svg)

Sitio estático hecho con Next.js 15 y TypeScript. Todo el contenido (textos, proyectos, PRs) está en `lib/data.ts`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera el sitio estático en out/
```

Las imágenes, fuentes y el video viven en `assets/` como base64 y se generan en `public/` antes de cada build con `scripts/assets.mjs`.
