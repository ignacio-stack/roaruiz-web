// @ts-check
/** Traduce `deploy/routes.mjs` al formato de cada plataforma. */
import { headers, notFound, redirects, rewrites } from './routes.mjs';

// ---------- Netlify (_redirects / _headers en dist/) ----------

export function netlifyRedirects() {
  /** @param {[string, string]} rule @param {number} status */
  const line = ([from, to], status) => `${from}  ${to}  ${status}`;
  return [
    '# Generado desde deploy/routes.mjs. No editar a mano.',
    '',
    '# Reescrituras (feeds)',
    ...rewrites.map((r) => line(r, 200)),
    '',
    '# Redirecciones 301',
    ...redirects.map((r) => line(r, 301)),
    '',
    '# Respuestas 404 (la regla /en/* debe ser la última)',
    ...notFound.map((r) => line(r, 404)),
    '',
  ].join('\n');
}

export function netlifyHeaders() {
  return [
    '# Generado desde deploy/routes.mjs. No editar a mano.',
    ...headers.flatMap(({ source, values }) => [source, ...Object.entries(values).map(([k, v]) => `  ${k}: ${v}`)]),
    '',
  ].join('\n');
}

// ---------- Vercel (vercel.json) ----------

/** `/2016/*` -> `/2016/:path*` (sintaxis path-to-regexp de Vercel). */
const toVercel = (/** @type {string} */ p) => p.replace(/\/\*$/, '/:path*');

export function vercelConfig() {
  return {
    $schema: 'https://openapi.vercel.sh/vercel.json',
    framework: 'astro',
    buildCommand: 'npm run build',
    outputDirectory: 'dist',
    trailingSlash: true,
    // statusCode explícito: `permanent: true` devolvería 308, y las URLs antiguas usaban 301.
    redirects: redirects.map(([from, to]) => ({ source: toVercel(from), destination: to, statusCode: 301 })),
    rewrites: rewrites.map(([from, to]) => ({ source: toVercel(from), destination: to })),
    headers: headers.map(({ source, values }) => ({
      source: toVercel(source),
      headers: Object.entries(values).map(([key, value]) => ({ key, value })),
    })),
  };
}

export const vercelJson = () => JSON.stringify(vercelConfig(), null, 2) + '\n';
