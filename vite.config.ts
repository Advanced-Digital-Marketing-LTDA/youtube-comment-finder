import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';
import appOptions from './sveltekit.options.js';

export default defineConfig({
	plugins: [sveltekit(appOptions)],
	test: {
		environment: 'node',
		exclude: ['**/node_modules/**']
	}
});
