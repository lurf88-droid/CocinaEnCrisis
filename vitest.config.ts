import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['__tests__/**/*.test.ts'],
    setupFiles: ['./__tests__/setup.ts'],
    globals: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  plugins: [
    {
      name: 'replace-asset-requires',
      enforce: 'pre',
      transform(code, id) {
        // Solo archivos .ts / .tsx con require() a assets
        if (!/\.(?:ts|tsx)$/.test(id)) return null;
        if (!code.includes('require(')) return null;

        // require('...webp') → "...webp" (string literal)
        return code.replace(
          /require\(\s*(['"])([^'"]+\.(?:webp|png|jpg|jpeg|gif|svg|mp3|wav|ttf|otf))\1\s*\)/g,
          (_match, _quote, assetPath) => JSON.stringify(assetPath),
        );
      },
    },
  ],
});