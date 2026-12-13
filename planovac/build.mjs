// Sestaví dist/ = přesně to, co patří na FTP do složky subdomény planovac.srma.cz.
// Použití: node build.mjs   (potřebuje esbuild, react a react-dom v node_modules nebo NODE_PATH)
import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const out = 'dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out + '/assets', { recursive: true });

await build({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  minify: false, // po řádcích: nasazuje se řádkovým rozdílem proti verzi na serveru
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  outfile: out + '/assets/app.js',
  nodePaths: (process.env.NODE_PATH || '').split(':').filter(Boolean),
  legalComments: 'none',
});
await build({ entryPoints: ['src/styles.css'], bundle: true, minify: true, outfile: out + '/assets/app.css', external: ['/fonts/*'] });

cpSync('public', out, { recursive: true });
cpSync('api', out + '/api', { recursive: true, filter: (f) => !/config\.php$|service-account\.json$/.test(f) && !/sessions\/sess_/.test(f) });

const v = createHash('sha256').update(readFileSync(out + '/assets/app.js')).update(readFileSync(out + '/assets/app.css')).digest('hex').slice(0, 10);
writeFileSync(out + '/index.html', readFileSync(out + '/index.html', 'utf8').replaceAll('__V__', v));
if (!existsSync(out + '/fonts/figtree-latin.woff2')) console.warn('Pozor: chybí písmo v public/fonts');
console.log('Hotovo: dist/ (verze ' + v + ')');
