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
- `styles.css` — shared reset, typography, shell, navigation, header, footer and reusable components.
- `app.js` — mock data, state, page selection, template loading, dynamic rendering and event handlers.
- `pages/<feature>/<module>/index.html` - 17 standalone HTML templates grouped by the major sidebar feature and its child modules.
- `pages/<feature>/<module>/style.css` - one stylesheet paired with each module template and activated with it.
- `scripts/check-templates.js` — checks HTML/CSS pairs, template references, unused/missing files and UTF-8 encoding.

### Template loading contract

`loadPageTemplate(name)` fetches `./pages/${name}/index.html` and loads `./pages/${name}/style.css`. HTML and CSS are cached; only the active page stylesheet is enabled, while the previous page stylesheet is disabled. A page's static structure belongs in its HTML template and its page-only selectors belong in the matching CSS file. JavaScript remains responsible for data-driven content (for example table rows, option lists and wizard steps), state, event handlers and existing demo behavior. Feature logic is separated into `scripts/<feature>/<module>.js`; `index.html` loads these classic scripts in dependency order before `app.js`. The scripts intentionally share the existing global lexical scope to preserve behavior without converting the prototype to ES modules. Shared navigation, page heading and reusable components remain styled by `styles.css`. Nested fragments can pass `{ activateStylesheet: false }` so they do not disable the stylesheet of the page that contains them (currently `logistics/tracking-detail/index.html` is styled by `logistics/tracking/style.css`).

When changing a page's static structure or page-only appearance, edit its matching `index.html` and `style.css` files inside `pages/<feature>/<module>/`. If adding or removing a template, keep the HTML/CSS pair and `loadPageTemplate()` references in sync. Keep all source, template and stylesheet files encoded as UTF-8.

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
Get-ChildItem scripts -Recurse -Filter *.js | ForEach-Object { node --check $_.FullName }
node scripts/check-templates.js
```
