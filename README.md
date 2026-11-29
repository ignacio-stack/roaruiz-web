# roaruiz.com

Web de **Roa Ruiz Abogados** (Ibiza), reconstruida a partir de Wayback Machine tras perder el WordPress original.
Mismo diseño, mismas URLs, en **Astro 7 + Tailwind 4**, 100 % estática y desplegable en **Netlify**.

- Español en la raíz (`/`) e inglés bajo `/en/`, igual que el sitio original (TranslatePress).
- Sin base de datos, sin PHP, sin plugins: nada que mantener ni que se pueda infectar.

## Comandos

Requiere Node ≥ 22.23.4 (ver `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/ en local
npm run check     # tipos (astro check) + vercel.json al día
npm run deploy:config  # regenera vercel.json desde deploy/routes.mjs
```

## Estructura

```
src/
  content/posts/*.md        Entradas del blog (19). El nombre del archivo es la URL: /<nombre>/
  content/pages/{es,en}/    "La Firma" y "Aviso legal" en markdown
  data/site.json            Áreas de práctica y equipo (es/en)
  data/taxonomy.json        Nombres de categorías y etiquetas (es/en)
  lib/i18n.ts               Textos de la interfaz (es/en) y utilidades de rutas
  assets/posts/             Imágenes destacadas de las entradas (se optimizan al compilar)
  assets/site/              Logos, iconos de áreas, cabeceras de página, slider
  assets/fonts/             Subconjunto de las fuentes de iconos originales del tema
  pages/[...lang]/          Rutas: cada archivo genera la versión es y la versión /en/
public/wp-content/uploads/  Imágenes con su URL original de WordPress (enlaces externos siguen vivos)
deploy/routes.mjs           Redirecciones, reescrituras y cabeceras (Netlify y Vercel)
netlify.toml / vercel.json  Configuración de cada plataforma (vercel.json se genera)
```

### Añadir una entrada

Crea `src/content/posts/mi-entrada.md`:

```md
---
title: "Título"
date: 2026-10-14T10:00:00+02:00
categories: ["derecho-laboral"]   # slugs de taxonomy.json
tags: ["despido"]
image: "mi-imagen.jpg"            # archivo en src/assets/posts/ (opcional)
imageAlt: "Texto alternativo"
excerpt: "Resumen para las tarjetas."
description: "Meta description (opcional, por defecto el excerpt)."
---
Texto en markdown…
```

Una categoría o etiqueta nueva se declara en `src/data/taxonomy.json` (nombre en `es` y `en`).

### Slider de portada

La portada muestra un slider si existen `src/assets/site/slider-1.jpg`, `slider-2.jpg`… (también `.png`/`.webp`).
Las dos imágenes originales no estaban archivadas en Wayback Machine, así que de momento no hay slider.

## Despliegue (Netlify o Vercel)

Las dos plataformas funcionan con las mismas reglas. Las redirecciones, reescrituras y cabeceras se definen **solo** en
`deploy/routes.mjs`:

- **Netlify**: el build genera `dist/_redirects` y `dist/_headers`. `netlify.toml` solo contiene el build (`npm run build`, `dist`, Node 22).
- **Vercel**: usa `vercel.json`, que se genera a partir del mismo archivo. Si cambias `deploy/routes.mjs`, ejecuta `npm run deploy:config` y commitea `vercel.json`
  (`npm run check` avisa si se ha quedado desfasado). En Vercel, configura Node 22 o 24 en el proyecto.

Pasos para cualquiera de las dos:

1. Nuevo sitio o proyecto desde este repositorio (la configuración de build se detecta sola).
2. Asigna el dominio `roaruiz.com` como principal y redirige `www` a él.
3. HTTPS automático.

Las reglas conservan las URLs del WordPress: permalinks antiguos (`/2016/05/slug/` → `/slug/`), `/feed/`,
feeds por categoría, fichas de profesionales de demostración (→ `/profesionales/`) y 404 en español / inglés.

## Notas sobre lo recuperado

- Contenido, textos y estructura: última captura disponible en Wayback Machine de cada URL.
- **Imágenes destacadas**: Wayback solo archivó 4 de las 19.
  Las demás entradas muestran un marcador con la «R» del logo. Para restaurarlas basta copiar el archivo original a
  `src/assets/posts/` con el nombre que figura en el campo `image` de la entrada (p. ej. `building-1565849_1920.jpg`).
- **Comentarios**: se eliminaron (el único conservado era spam).
- **Analítica y cookies**: Google Analytics (UA-78060763-1, Universal Analytics ya no funciona desde 2023) y el aviso de
  cookies se han retirado; el sitio no instala cookies propias (solo el mapa de Google Maps de Contacto puede cargar las suyas). Si se quiere GA4, hay que añadirlo en
  `src/layouts/Layout.astro` junto con un aviso de consentimiento.
- **Búsqueda**: la lupa abre un buscador en el navegador (`/search.json`, `/en/search.json`).
- **Contacto**: dirección, teléfono, correo y mapa de Google Maps, como en el original (la zona derecha del original
  estaba vacía; no había formulario visible).
