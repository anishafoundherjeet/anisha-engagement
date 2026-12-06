'use strict';
const fs = require('fs').promises;
const path = require('path');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const extensions = new Set(['.html', '.css', '.js', '.svg', '.png', '.jpg', '.jpeg', '.mp3', '.ics', '.woff2', '.webp', '.m4a', '.txt']);

async function copy(source, destination) {
  const info = await fs.lstat(source);
  // Publish only site assets, never symlinks, source prompts, or local configuration.
  if (info.isSymbolicLink()) throw new Error('Symbolic links are not publishable: ' + source);
  if (info.isDirectory()) {
    await fs.mkdir(destination, { recursive: true });
    for (const entry of await fs.readdir(source)) await copy(path.join(source, entry), path.join(destination, entry));
  } else if (extensions.has(path.extname(source))) {
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.copyFile(source, destination);
  }
}

(async () => {
  await fs.rm(dist, { recursive: true, force: true });
  await fs.mkdir(dist, { recursive: true });
  const sources = ['index.html', 'css/style.css', 'js/main.js', 'js/garden.js'];
  const assets = new Set();
  // Publish referenced assets only, even if old files remain in the GitHub repo.
  for (const source of sources) {
    await copy(path.join(root, source), path.join(dist, source));
    const text = await fs.readFile(path.join(root, source), 'utf8');
    const pattern = /(?:\.\.\/)?(assets\/[a-zA-Z0-9_./-]+\.(?:webp|png|jpe?g|svg|m4a|mp3|ics|woff2))/g;
    for (const match of text.matchAll(pattern)) {
      if (match[1].split('/').includes('..')) throw new Error('Invalid asset path: ' + match[1]);
      assets.add(match[1]);
    }
  }
  // Keep the redistribution licenses with the self-hosted fonts.
  for (const name of await fs.readdir(path.join(root, 'assets/fonts'))) {
    if (name.endsWith('-OFL.txt')) assets.add('assets/fonts/' + name);
  }
  for (const asset of assets) await copy(path.join(root, asset), path.join(dist, asset));
  if (process.env.SITE_URL) {
    const site = new URL(process.env.SITE_URL.replace(/\/$/, '') + '/');
    if (site.protocol !== 'https:') throw new Error('SITE_URL must use HTTPS.');
    const html = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
    const published = html.replace(/content="(assets\/art\/wax-seal-ah\.png(?:\?[^\"]*)?)"/g, (_, imagePath) => {
      const image = new URL(imagePath, site).href.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
      return 'content="' + image + '"';
    });
    await fs.writeFile(path.join(dist, 'index.html'), published);
  }
  await fs.writeFile(path.join(dist, '.nojekyll'), '');
  console.log('Built dist/ — ready for GitHub Pages.');
})().catch(error => { console.error(error.message); process.exitCode = 1; });
