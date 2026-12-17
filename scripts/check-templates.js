const fs = require("node:fs");
const path = require("node:path");
const { TextDecoder } = require("node:util");
const root = path.resolve(__dirname, "..");
const pagesDir = path.join(root, "pages");
const decoder = new TextDecoder("utf-8", { fatal: true });
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const referenced = new Set([...app.matchAll(/loadPageTemplate\(["']([^"']+)["'](?:\s*,\s*\{[^}]*\})?\)/g)].map(match => match[1]));
const errors = [];
const entries = fs.readdirSync(pagesDir, { withFileTypes: true });
const dirs = entries.filter(entry => entry.isDirectory());
const available = new Set(dirs.map(entry => entry.name));
for (const entry of entries) if (entry.isFile()) errors.push(`Unexpected loose file: pages/${entry.name}`);
for (const name of referenced) {
  const dir = path.join(pagesDir, name);
  const html = path.join(dir, "index.html");
  const css = path.join(dir, "style.css");
  if (!fs.existsSync(html)) { errors.push(`Missing template: pages/${name}/index.html`); continue; }
  if (!fs.existsSync(css)) errors.push(`Missing stylesheet: pages/${name}/style.css`);
  for (const file of [html, css]) if (fs.existsSync(file)) {
    try { const content = decoder.decode(fs.readFileSync(file)); if (content.includes("\uFFFD")) errors.push(`Replacement character found: ${path.relative(root, file)}`); }
    catch { errors.push(`Invalid UTF-8: ${path.relative(root, file)}`); }
  }
  for (const extra of fs.readdirSync(dir)) if (!["index.html", "style.css"].includes(extra)) errors.push(`Unexpected file in pages/${name}: ${extra}`);
}
for (const name of available) if (!referenced.has(name)) errors.push(`Unreferenced page directory: pages/${name}`);
for (const file of ["app.js", "index.html", "styles.css", "README.md"]) {
  try { const content = decoder.decode(fs.readFileSync(path.join(root, file))); if (content.includes("\uFFFD")) errors.push(`Replacement character found: ${file}`); }
  catch { errors.push(`Invalid UTF-8: ${file}`); }
}
if (errors.length) { console.error("Template checks failed:"); for (const error of errors) console.error(`- ${error}`); process.exitCode = 1; }
else { console.log(`PASS: ${referenced.size} page references match ${available.size} page folders (index.html + style.css).`); console.log("PASS: no loose page files; all checked sources/assets are valid UTF-8."); }
