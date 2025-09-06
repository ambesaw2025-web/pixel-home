const { build } = require('esbuild');

build({
  entryPoints: ['./client/App.tsx'],
  bundle: true,
  outfile: './dist/bundle.js',
  platform: 'browser',
  target: 'es2020',
}).catch(() => process.exit(1));
