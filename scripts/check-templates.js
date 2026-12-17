const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const pages = path.join(root, 'pages');
const scriptsRoot = path.join(root, 'scripts');
const decoder = new TextDecoder('utf-8', { fatal: true });
const errors = [];
const referencedTemplates = new Set();
const loadedScripts = new Set();
const featureFolders = new Set();
const moduleFolders = new Set();

function checkUtf8(file, label) {
  try {
    const content = decoder.decode(fs.readFileSync(file));
    if (content.includes('\uFFFD')) errors.push(`Replacement character: ${label}`);
    return content;
  } catch {
    errors.push(`Invalid UTF-8: ${label}`);
    return '';
  }
}

const index = checkUtf8(path.join(root, 'index.html'), 'index.html');
for (const match of index.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
  const src = match[1];
  if (!src.startsWith('./') || !src.endsWith('.js')) continue;
  const relative = src.slice(2);
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep)) { errors.push(`Script escapes project root: ${src}`); continue; }
  if (!fs.existsSync(file)) { errors.push(`Missing script: ${src}`); continue; }
  loadedScripts.add(relative.replaceAll('\\', '/'));
  const content = checkUtf8(file, relative);
  for (const template of content.matchAll(/loadPageTemplate\(\s*["']([^"']+)["']/g)) referencedTemplates.add(template[1]);
}

function walkPages(dir, relative = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const child = relative ? `${relative}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!relative) featureFolders.add(entry.name); else moduleFolders.add(child);
      walkPages(full, child);
    } else if (!['index.html', 'style.css'].includes(entry.name)) errors.push(`Unexpected file: pages/${child}`);
  }
}
walkPages(pages);
for (const name of referencedTemplates) {
  const parts = name.split('/');
  if (parts.length !== 2) { errors.push(`Template key must be feature/module: ${name}`); continue; }
  const dir = path.join(pages, ...parts);
  for (const filename of ['index.html', 'style.css']) {
    const file = path.join(dir, filename);
    if (!fs.existsSync(file)) errors.push(`Missing asset: pages/${name}/${filename}`);
    else checkUtf8(file, `pages/${name}/${filename}`);
  }
}
for (const name of moduleFolders) if (!referencedTemplates.has(name)) errors.push(`Orphan module folder: pages/${name}`);
for (const name of featureFolders) if (![...referencedTemplates].some(key => key.startsWith(`${name}/`))) errors.push(`Orphan feature folder: pages/${name}`);
for (const name of new Set([...referencedTemplates].map(key => key.split('/')[0]))) if (!featureFolders.has(name)) errors.push(`Missing feature folder: pages/${name}`);

function walkScripts(dir, relative = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const child = relative ? `${relative}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkScripts(full, child);
    else if (entry.name.endsWith('.js') && child !== 'check-templates.js') {
      if (!loadedScripts.has(`scripts/${child}`)) errors.push(`Unloaded JavaScript module: scripts/${child}`);
      checkUtf8(full, `scripts/${child}`);
    }
  }
}
walkScripts(scriptsRoot);
for (const file of ['app.js', 'styles.css', 'README.md']) checkUtf8(path.join(root, file), file);

if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`PASS: ${referencedTemplates.size} templates, ${loadedScripts.size} loaded scripts, ${featureFolders.size} page feature folders, UTF-8 valid.`);
