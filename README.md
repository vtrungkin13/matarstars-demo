# MatarStars Frontend Demo

Standalone frontend prototype for exploring the MatarStars operations UI. All records are synthetic and all state-changing actions are local demo behavior.

## Run locally

Requirements: Python 3 (or another static HTTP server) and a modern browser.

From this directory, run:

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Open <http://127.0.0.1:8765/>. Serve the directory over HTTP instead of opening `index.html` with `file://`, because `app.js` loads page templates with `fetch()`.

## Pages

Use the `page` query parameter to open a section directly:

| URL | Section |
|---|---|
| `/?page=dashboard` | Dashboard |
| `/?page=vehicles` | Vehicle list |
| `/?page=customers` | Customer list |
| `/?page=orders` | Trip/order management |
| `/?page=online` | Online order entry |
| `/?page=upload` | Excel upload prototype |
| `/?page=input-system` | Excel import prototype |
| `/?page=stockin` | Stock-in management |
| `/?page=stockout` | Stock-out management |
| `/?page=inventory` | Inventory balance |
| `/?page=stockreport` | Stock movement report |
| `/?page=maintenance` | Maintenance management |
| `/?page=maintenance-report` | Maintenance report |
| `/?page=tracking` | Order tracking |
| `/?page=reports` | Revenue report |
| `/?page=debt` | Debt report |

## Project structure

- `index.html` — application shell, shared navigation and content mount points.
- `styles.css` — shared layout and component styles.
- `app.js` — mock data, state, page selection, template loading, dynamic rendering and event handlers.
- `pages/*.html` — 17 standalone HTML templates loaded by `app.js` and populated through named placeholders.
- `scripts/check-templates.js` — checks template references, unused/missing templates and UTF-8 encoding.

### Template loading contract

`loadPageTemplate(name)` fetches `./pages/${name}.html` and caches the response in memory. A page's static structure belongs in its corresponding HTML template. JavaScript remains responsible for data-driven content (for example table rows, option lists and wizard steps), state, event handlers and existing demo behavior. Shared navigation and page-heading markup are rendered by the shared JavaScript layout helpers.

When changing a page's static structure, edit its file under `pages/`. If adding or removing a template, keep the `loadPageTemplate()` references and the files in `pages/` in sync. Keep all source and template files encoded as UTF-8.

## Scope and limitations

- This change separates page markup from JavaScript; it is not a redesign or a business-logic rewrite.
- All records are synthetic demo data; changes are held locally in browser memory and reset on reload.
- No production backend API is called, and no production data is included.
- Excel upload controls demonstrate the UI only; files are not uploaded to a server or processed as production workbooks.
- Existing prototype behavior and pre-existing runtime issues are outside the scope of the markup refactor.

## Development checks

Run from this directory:

```bash
node --check app.js
node scripts/check-templates.js
```
