import { defineConfig } from 'vitest/config';

export default defineConfig({
	css: {
		// Same scoping as @wordpress/build, so a test sees hashed class names.
		modules: { generateScopedName: '[local]_[hash:base64:5]' },
	},
	test: {
		globals: true,
		environment: 'happy-dom',
		setupFiles: ['./vitest.setup.ts'],
		include: ['packages/*/src/**/__tests__/**/*.test.{ts,tsx}'],
		css: { include: [/\.module\.css$/] },
	},
});
