// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Dominio público. Se usa para las URL absolutas de Open Graph, el canonical
  // y el sitemap. Puede sobrescribirse con la variable de entorno SITE_URL.
  site: process.env.SITE_URL || 'https://avyra.cuenta.dpdns.org',

  output: 'static',
  trailingSlash: 'ignore',

  // Permite que las clases con ámbito lleguen a componentes hijos (Image, Ornament).
  scopedStyleStrategy: 'class',

  integrations: [sitemap()],
});