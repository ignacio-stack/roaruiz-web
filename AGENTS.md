# AGENTS.md

Guía para agentes de IA (y personas) que trabajen en este repositorio.

## Qué es

Web estática de **Roa Ruiz Abogados** (despacho de Ibiza), `https://roaruiz.com`.
Se reconstruyó desde Wayback Machine después de perder el WordPress original. **El objetivo es conservar el diseño
y las URLs del sitio original**: no rediseñes, no renombres rutas y no "modernices" textos sin que lo pidan.

- Stack: **Astro 7** (salida estática) + **Tailwind CSS 4** (vía `@tailwindcss/vite`) + `@astrojs/sitemap`.
- Sin framework de UI (ni React ni Vue), sin backend, sin base de datos. El poco JS que hay va en `<script>` dentro de los componentes `.astro`.
- Despliegue: **Netlify o Vercel**, ambos soportados con las mismas reglas (ver «Despliegue»).
- El idioma del proyecto es el **español**: textos, comentarios de código y mensajes de commit.

## Entorno y comandos

- Node **≥ 22.23.4** (lo exige Astro 7.4). `.nvmrc` = `22`. En Netlify, `NODE_VERSION = "22"`.
  - En la máquina del autor (Windows) el Node global puede ser antiguo; hay versiones en el nvm de Herd
    (`C:\Users\Usuario\.config\herd\bin\nvm\v26.13.1`). Antepón esa ruta al `PATH` en lugar de cambiar el Node global.
- Gestor de paquetes: **npm** (hay `package-lock.json`; no uses pnpm ni yarn).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/
npm run check     # astro check (tipos) + comprueba que vercel.json esté al día; tiene que pasar sin errores ni avisos
npm run deploy:config  # regenera vercel.json desde deploy/routes.mjs
```

No hay tests. **Comprobación mínima antes de dar algo por terminado:** que `npm run check` y `npm run build` terminen
sin errores ni avisos. Si cambias rutas o enlaces, revisa también los enlaces internos de `dist/`.

Notas de dependencias:
- `typescript` está fijado en **^6** porque `@astrojs/check` 0.9.x no admite TS 7. No lo subas a 7 hasta que lo admita.

## Estructura

```
src/
  content.config.ts         Colecciones: posts y pages (esquemas zod)
  content/posts/*.md        Entradas del blog. El nombre del archivo ES el slug y la URL: /<slug>/ y /en/<slug>/
  content/pages/{es,en}/    "La Firma" y "Aviso legal" (markdown, una versión por idioma)
  data/site.json            Áreas de práctica y equipo (es/en)
  data/taxonomy.json        Nombres de categorías y etiquetas (es/en)
  lib/i18n.ts               Textos de la interfaz (es/en), localePath(), langPaths(), formatDate()
  lib/content.ts            getPosts() (ordenadas de más reciente a más antigua), nombres de taxonomía, postImage()
  lib/assets.ts             siteImages: imágenes de src/assets/site indexadas por nombre de archivo
  lib/pagination.ts         Tamaño de página del archivo de autor
  layouts/Layout.astro      <head> (SEO, hreflang, OG, JSON-LD LegalService), cabecera, pie y buscador
  components/               Header, Footer, PostCard, PostRow, PageHeader, HeroSlider, SearchOverlay, Icon…
  pages/[...lang]/          Cada ruta genera la versión es (raíz) y la versión /en/
  pages/404.astro, en/404.astro
  pages/feed.xml.ts         RSS (Netlify sirve /feed/ y los feeds antiguos de WP reescribiendo a /feed.xml)
  styles/global.css         Tailwind + fuentes + tokens de tema (@theme) + estilos heredados del tema WP
  assets/posts/             Imágenes destacadas (Astro las optimiza a webp)
  assets/site/              Logos, iconos de áreas, cabeceras de página, slider-N.*
  assets/fonts/             Subconjunto de las fuentes de iconos del tema original (icomoon, theme)
public/wp-content/uploads/  Imágenes con su URL original de WordPress. NO moverlas ni renombrarlas: hay enlaces externos que apuntan a ellas
deploy/routes.mjs           ÚNICA fuente de redirecciones, reescrituras, 404 y cabeceras (Netlify y Vercel)
deploy/generate.mjs         Traduce routes.mjs a _redirects/_headers (Netlify) y vercel.json
deploy/integration.mjs      Integración Astro: escribe dist/_redirects y dist/_headers al compilar
scripts/deploy-config.mjs   Regenera (o con --check, verifica) vercel.json
netlify.toml                Solo build y versión de Node
vercel.json                 GENERADO: no editar a mano
```

## Convenciones importantes

### URLs e idiomas
- `trailingSlash: 'always'` y `build.format: 'directory'`: **todas las rutas internas terminan en `/`**.
- Español en la raíz y inglés bajo `/en/`. Construye los enlaces siempre con `localePath(lang, '/ruta/')`; no concatenes `/en` a mano.
- Las páginas de `src/pages/[...lang]/` usan `getStaticPaths()` con `langPaths()` (o un equivalente con `params.lang = undefined` para `es`).
  `langPaths()` tiene que devolver un array nuevo en cada llamada.
- Las entradas del blog **solo están en español**: la versión `/en/<slug>/` muestra el mismo contenido con la interfaz en inglés,
  igual que el original (TranslatePress). Los nombres de etiquetas se muestran en español en ambos idiomas (`tagName`), y es intencionado.
- Cualquier texto de interfaz nuevo se añade a **los dos** idiomas en `lib/i18n.ts`.

### Contenido
- Entrada nueva: `src/content/posts/<slug>.md` con el frontmatter de `content.config.ts`
  (`title`, `date`, `categories`, `tags`, `image`, `imageAlt`, `excerpt`, `description?`). Hay un ejemplo en el README.
- Categorías y etiquetas son slugs que deben existir en `src/data/taxonomy.json` (con nombre `es` y `en`).
- `image` es un nombre de archivo de `src/assets/posts/`. Si no existe, se muestra un marcador con la «R» del logo (`ImagePlaceholder`).
  Faltan muchas imágenes originales; **no inventes ni descargues imágenes de sustitución** sin que te lo pidan.
- No cambies el slug (nombre de archivo) de una entrada publicada. Si es imprescindible, añade la redirección 301 en `deploy/routes.mjs` (con `withEn()` para la versión en inglés) y ejecuta `npm run deploy:config`.
- Slider de portada: se activa solo si existen `src/assets/site/slider-1.jpg`, `slider-2.jpg`… (también `.png`/`.webp`). Ahora mismo no hay ninguna.

### Estilos
- Tailwind 4 sin `tailwind.config`: los tokens (colores `ink`, `heading`, `gold`, `line`…, fuentes `sans`/`serif`, breakpoint `lg` = 960px)
  están en `@theme` de `src/styles/global.css`. Usa esos tokens en lugar de colores sueltos.
- Fuentes autoalojadas con `@fontsource` (Montserrat y Libre Baskerville). No añadas Google Fonts ni CDNs externos.
- Los iconos son glifos de las fuentes del tema original (`components/Icon.astro`). Si hace falta un icono que no está en el subconjunto,
  dilo en lugar de meter otra librería de iconos.

### Imágenes
- Para imágenes de `src/assets/` usa `<Image>` / `getImage` de `astro:assets`.
- `public/wp-content/uploads/` es solo para conservar URLs heredadas (favicons, logos y miniaturas antiguas).

## Despliegue (Netlify y Vercel)

- **Las redirecciones y cabeceras se editan SOLO en `deploy/routes.mjs`.** Nunca en `netlify.toml`, `vercel.json` ni `public/_redirects`.
  Después de cambiarlas, ejecuta `npm run deploy:config` y commitea el `vercel.json` regenerado (`npm run check` falla si no está al día).
- Netlify: el build genera `dist/_redirects` y `dist/_headers` (salvo si `VERCEL` está definido).
- Vercel: lee `vercel.json` (`trailingSlash: true`, redirecciones con `statusCode: 301` explícito, porque `permanent` daría 308).
- Las reglas conservan el SEO del WordPress: permalinks `/AAAA/MM/slug/`, feeds, slugs que cambiaron, fichas de profesionales de
  demostración y 404 en inglés para `/en/*`. **El orden importa**: gana la primera regla que coincide.
- Diferencias entre plataformas que hay que tener en cuenta:
  - Netlify solo aplica una redirección si la ruta no existe como archivo, mientras que Vercel la aplica siempre. No redirijas una ruta que exista en `dist/`.
  - Vercel no permite responder 404 con otra página: `notFound` solo se aplica en Netlify. En Vercel, la 404 en español
    (`components/NotFound.astro`) manda a `/en/404/` con un script las rutas que empiezan por `/en/`.

## Privacidad y aspectos legales

- El sitio no instala cookies propias ni tiene analítica. Si se añade analítica (GA4…), hace falta un aviso de consentimiento.
- El iframe de Google Maps en Contacto carga cookies de terceros sin consentimiento previo.
- `content/pages/*/aviso-legal.md` procede del WordPress y **está desactualizado**: cita la LOPD 15/1999 en vez del RGPD y la LOPDGDD,
  menciona Hosteurope como hosting y contiene un marcador «(**enlazar**)» para una política de cookies que no existe.
  Es texto legal del despacho: **no lo reescribas sin que lo pidan expresamente**. Si lo cambias, señala que debe revisarlo un abogado.
- Los datos de contacto (dirección, teléfono, NAP del JSON-LD de `Layout.astro`) tienen que coincidir en todo el sitio.

## Git

- Rama principal: `main`.
- No subas `dist/`, `.astro/`, `node_modules/` ni `.env*` (ya están en `.gitignore`).
