// @ts-check
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { netlifyHeaders, netlifyRedirects, vercelJson } from './generate.mjs';

/**
 * Al terminar el build escribe `dist/_redirects` y `dist/_headers` (Netlify) y avisa si `vercel.json` no está al día.
 * En Vercel no los escribe para no publicarlos como archivos estáticos.
 * @returns {import('astro').AstroIntegration}
 */
export default function deployRoutes() {
  /** @type {URL} */
  let root;
  return {
    name: 'deploy-routes',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = config.root;
      },
      'astro:build:done': async ({ dir, logger }) => {
        if (!process.env.VERCEL) {
          await fs.writeFile(new URL('_redirects', dir), netlifyRedirects());
          await fs.writeFile(new URL('_headers', dir), netlifyHeaders());
          logger.info('_redirects y _headers generados');
        }
        const current = await fs.readFile(new URL('vercel.json', root), 'utf8').catch(() => '');
        if (current.replace(/\r\n/g, '\n') !== vercelJson()) {
          logger.warn(`${fileURLToPath(new URL('vercel.json', root))} no está al día: ejecuta \`npm run deploy:config\``);
        }
      },
    },
  };
}
