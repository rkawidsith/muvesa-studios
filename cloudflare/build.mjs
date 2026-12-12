import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, '.cloudflare-static');
const origin = new URL(process.env.SITE_ORIGIN || 'https://muvesa-studios.onrender.com');
if (origin.protocol !== 'https:' || origin.pathname !== '/' || origin.search || origin.hash || origin.username || origin.password) {
  throw new Error('SITE_ORIGIN must be a bare HTTPS origin.');
}
const indexable = process.env.SITE_INDEXABLE === '1';
if (indexable && !process.env.SITE_ORIGIN) throw new Error('Set SITE_ORIGIN before enabling indexing.');
const pages = ['index.html', 'immersive.html', 'privacy.html', 'campaigns/aelorya.html', 'campaigns/lyum.html', 'campaigns/vorelyxa.html'];
const files = [
  ...pages, 'campaigns/vorelyxa-spatial.js', 'interactive-1.js', 'interactive-2.js',
  'interactive-3.js', 'interactive-4.js', 'manifest.webmanifest', 'sw.js', 'muvesa-studios.vcf',
  'media', 'preview-media', 'MUVESA_Logo_Refined_FINALIZED without logo.mp4'
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of files) {
  await mkdir(join(output, file, '..'), { recursive: true });
  await cp(join(root, file), join(output, file), { recursive: true });
}

for (const file of pages) {
  const full = join(output, file);
  const source = await readFile(full, 'utf8');
  const embedded = new Map();
  let html = source.replaceAll('https://muvesa-studios.onrender.com', origin.origin)
    .replace(/data:image\/webp;base64,([a-z0-9+/=]{8192,})/gi, (_, encoded) => {
      const bytes = Buffer.from(encoded, 'base64');
      const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
      const path = 'media/inline-' + hash + '.webp';
      embedded.set(path, bytes);
      return '/' + path;
    })
    .replace(/((?:href|content)="(?:https:\/\/[^/"]+)?\/(?:campaigns\/[^"/]+|privacy|immersive))\.html(?=[#?"])/g, (match, clean) => !indexable && match.includes(origin.origin) ? match : clean);
  for (const [id, name] of Object.entries({ hrtqJLRfBJ0: 'vorelyxa', '4GEeTekDApo': 'aelorya', dOQeRgbV6GE: 'lyum' })) {
    html = html.replaceAll('https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg', '/media/campaign-posters/' + name + '.webp');
  }
  if (file === 'index.html') html = html.replace('id="master-logo" playsinline preload="auto"', 'id="master-logo" playsinline preload="none"');
  await writeFile(full, html);
  for (const [path, bytes] of embedded) await writeFile(join(output, path), bytes);
}
const publicPaths = pages.map(page => page === 'index.html' ? '/' : '/' + (indexable ? page.replace(/\.html$/, '') : page));
await writeFile(join(output, 'robots.txt'), indexable
  ? 'User-agent: *\nAllow: /\nSitemap: ' + origin.origin + '/sitemap.xml\n'
  : 'User-agent: *\nDisallow: /\n');
await writeFile(join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + publicPaths.map(path => '<url><loc>' + origin.origin + path + '</loc></url>').join('') + '</urlset>\n');
const headers = await readFile(join(root, 'cloudflare', 'headers.txt'), 'utf8');
await writeFile(join(output, '_headers'), headers.replace('  X-Robots-Tag: noindex\n', indexable ? '' : '  X-Robots-Tag: noindex\n'));
await cp(join(root, 'cloudflare', '404.html'), join(output, '404.html'));

let count = 0;
let largest = 0;
async function check(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = join(directory, entry.name);
    if (entry.isDirectory()) await check(full);
    else {
      const { size } = await stat(full);
      count++;
      largest = Math.max(largest, size);
      if (size > 25 * 1024 * 1024) throw new Error('Asset exceeds 25 MiB: ' + full);
    }
  }
}
await check(output);
if (count > 20_000) throw new Error('Workers Free static asset limit exceeded.');
console.log('Prepared ' + count + ' files; largest ' + largest + ' bytes; indexing ' + (indexable ? 'enabled' : 'disabled') + '.');
