import { build } from 'esbuild';
import { copy } from 'esbuild-plugin-copy';

// Build for browser with ESM format
build({
  entryPoints: ['./client/App.tsx'],
  bundle: true,
  outfile: './dist/bundle.js',
  platform: 'browser',
  target: 'es2020',
  format: 'esm', // This fixes the import.meta issue
  loader: {
    '.svg': 'dataurl', // This will embed SVGs directly in the bundle
  },
  define: {
    'import.meta.env.MODE': '"production"', // Mock the environment variable
  },
}).catch((error) => {
  console.error('Build failed:', error);
  process.exit(1);
});
