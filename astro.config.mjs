// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import expressiveCode from 'astro-expressive-code';
import rehypeExpressiveCode from 'rehype-expressive-code';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from "@astrojs/sitemap"
import { rehypeExpressiveCodeOptions } from './ec.config.mjs';

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-sans',
      weights: [300, 400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      weights: [300, 400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],

  site: 'https://dingyuchen.github.io',

  // Emit `resume.html` rather than `resume/index.html`, so links like `/resume`
  // are served directly by Cloudflare static assets instead of 307-redirecting
  // to `/resume/`.
  trailingSlash: 'never',
  build: {
    format: 'file',
    // Moved off the default `_astro` dir so browsers that cached 404s for old
    // `/_astro/*` URLs (from a long-lived cache rule, since removed) fetch fresh copies.
    assets: '_assets',
  },

  integrations: [
    expressiveCode(),
    mdx({
      syntaxHighlight: false,
    }),
    sitemap()],

  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeExpressiveCode, rehypeExpressiveCodeOptions], rehypeKatex],
    }),
  },

  vite: {
    plugins: [tailwindcss()]
  },

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  }
});
