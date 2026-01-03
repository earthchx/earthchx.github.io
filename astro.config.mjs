// @ts-check

import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	site: 'https://example.com',
	integrations: [sitemap(), icon()],
	build: {
		inlineStylesheets: 'always',
	},
	vite: {
    	plugins: [tailwindcss()],
  	},
});
