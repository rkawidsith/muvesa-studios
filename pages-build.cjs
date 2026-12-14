const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const output = 'pages-dist';
const limit = 25 * 1024 * 1024;
const tracked = execFileSync('git', ['ls-files', '-z'], {encoding:'utf8'}).split('\0').filter(Boolean);
const skip = /^(?:backup\/|\.github\/|\.git|README\.md$|render\.yaml$|pages-build\.cjs$)/;
const redirects = [];
let count = 0;
fs.mkdirSync(output, {recursive:true});
for (const name of tracked.filter(name => !skip.test(name))) {
  const stat = fs.lstatSync(name);
  if (!stat.isFile()) throw new Error('Unexpected non-file: '+name);
  if (stat.size > limit) {
    if (!/\.(mp4|webm|mp3|m4a)$/i.test(name)) throw new Error('Asset exceeds Pages limit: '+name);
    const route = '/'+name.split('/').map(encodeURIComponent).join('/');
    redirects.push(route+' https://muvesa-studios.onrender.com'+route+' 302');
    console.log('Oversized media served from the Render backup: '+name);
    continue;
  }
  const target = path.join(output,name);
  fs.mkdirSync(path.dirname(target), {recursive:true});
  fs.copyFileSync(name,target);
  count++;
}
if(count+2>20000) throw new Error('Cloudflare Pages Free file limit exceeded');
fs.writeFileSync(path.join(output,'_redirects'),redirects.join('\n')+'\n');
fs.writeFileSync(path.join(output,'_headers'),`/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Robots-Tag: noindex
  Content-Security-Policy: base-uri 'self'; object-src 'none'; frame-ancestors 'self'

/media/*
  Cache-Control: public, max-age=86400

/preview-media/*
  Cache-Control: public, max-age=86400
`);
console.log('Pages output: '+count+' files and '+redirects.length+' media redirects');
