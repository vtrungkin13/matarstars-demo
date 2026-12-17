const fs = require("node:fs");
const path = require("node:path");
const { TextDecoder } = require("node:util");

const root = path.resolve(__dirname, "..");
const pagesDir = path.join(root, "pages");
const decoder = new TextDecoder("utf-8", { fatal: true });
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const referenced = new Set([...app.matchAll(/loadPageTemplate\(["']([^"']+)["']\)/g)].map(match => match[1]));
const files = fs.readdirSync(pagesDir).filter(file => file.endsWith(".html"));
const available = new Set(files.map(file => file.slice(0, -5)));
const errors = [];

for (const name of referenced) {
    const file = path.join(pagesDir, `${name}.html`);
    if (!fs.existsSync(file)) {
        errors.push(`Missing template: pages/${name}.html`);
        continue;
    }
    try {
        const content = decoder.decode(fs.readFileSync(file));
        if (content.includes("\uFFFD")) errors.push(`Replacement character found: pages/${name}.html`);
    } catch {
        errors.push(`Invalid UTF-8: pages/${name}.html`);
    }
}
for (const name of available) if (!referenced.has(name)) errors.push(`Unreferenced template: pages/${name}.html`);
for (const file of ["app.js", "index.html", "styles.css"]) {
    try {
        const content = decoder.decode(fs.readFileSync(path.join(root, file)));
        if (content.includes("\uFFFD")) errors.push(`Replacement character found: ${file}`);
    } catch {
        errors.push(`Invalid UTF-8: ${file}`);
    }
}
if (errors.length) {
    console.error("Template checks failed:");
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
} else {
    console.log(`PASS: ${referenced.size} app.js template references match ${available.size} HTML files.`);
    console.log("PASS: app.js, index.html, styles.css and all page templates are valid UTF-8.");
}
