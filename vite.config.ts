import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Production builds get a strict Content-Security-Policy: everything is served from the site itself, and the page
 * makes no network requests of its own. (Dev mode skips it because the React refresh preamble is an inline script.)
 */
const strictCsp = (): Plugin => ({
  name: 'zeena-strict-csp',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace(
      '<meta charset="UTF-8" />',
      `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; script-src 'self'; connect-src 'self'; form-action 'none'; base-uri 'self'" />`,
    ),
});

export default defineConfig({
  plugins: [react(), tailwindcss(), strictCsp()],
  server: { port: 5178 },
  build: { sourcemap: false },
});
