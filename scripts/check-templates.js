const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const pages = path.join(root, 'pages');
const scriptsRoot = path.join(root, 'scripts');
const dataRoot = path.join(root, 'data');
const decoder = new TextDecoder('utf-8', { fatal: true });
const errors = [];
const referencedTemplates = new Set();
const loadedScripts = new Set();
const referencedData = new Set();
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

function addScript(relative, sourceLabel) {
  const normalized = relative.replaceAll('\\', '/').replace(/^\.\//, '');
  const file = path.resolve(root, normalized);
  if (!file.startsWith(root + path.sep)) { errors.push(`Script escapes project root: ${sourceLabel}`); return; }
  if (!fs.existsSync(file)) { errors.push(`Missing script: ${sourceLabel}`); return; }
  loadedScripts.add(normalized);
  const content = checkUtf8(file, normalized);
  for (const template of content.matchAll(/loadPageTemplate\(\s*["']([^"']+)["']/g)) referencedTemplates.add(template[1]);
  if (normalized === 'scripts/core/data-loader.js') {
    for (const match of content.matchAll(/["'](scripts\/[^"']+\.js|app\.js)["']/g)) addScript(match[1], match[1]);
    for (const match of content.matchAll(/["']\.\/(data\/[^"']+\.json)["']/g)) referencedData.add(match[1]);
  }
}

const index = checkUtf8(path.join(root, 'index.html'), 'index.html');
for (const match of index.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) addScript(match[1], match[1]);

function walkFiles(dir, callback, relative = '') {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const child = relative ? `${relative}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, callback, child);
    else callback(full, child);
  }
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

walkFiles(scriptsRoot, (full, child) => {
  if (child.endsWith('.js') && child !== 'check-templates.js') {
    const relative = `scripts/${child}`;
    if (!loadedScripts.has(relative)) errors.push(`Unloaded JavaScript module: ${relative}`);
    checkUtf8(full, relative);
  }
});

walkFiles(dataRoot, (full, child) => {
  if (!child.endsWith('.json')) { errors.push(`Unexpected data file: data/${child}`); return; }
  const relative = `data/${child}`;
  if (!referencedData.has(relative)) errors.push(`Unreferenced JSON fixture: ${relative}`);
  const content = checkUtf8(full, relative);
  try { JSON.parse(content); } catch (error) { errors.push(`Invalid JSON: ${relative} (${error.message})`); }
});
for (const relative of referencedData) if (!fs.existsSync(path.join(root, relative))) errors.push(`Missing JSON fixture: ${relative}`);
for (const file of ['app.js', 'styles.css', 'README.md']) checkUtf8(path.join(root, file), file);

if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`PASS: ${referencedTemplates.size} templates, ${loadedScripts.size} loaded scripts, ${referencedData.size} JSON fixtures, ${featureFolders.size} page feature folders, UTF-8 valid.`);
