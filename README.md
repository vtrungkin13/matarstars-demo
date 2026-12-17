# MatarStars Frontend Demo

Standalone frontend prototype for exploring the MatarStars operations UI. All records are synthetic and all state-changing actions are local demo behavior.

## Run locally

Requirements: Python 3 (or any static HTTP server) and a modern browser.

From this directory, run:

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Open <http://127.0.0.1:8765/>. Serve the directory over HTTP rather than opening `index.html` with `file://`, because page templates are loaded with `fetch()` from `pages/`.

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
| `/?page=input-system` | Excel 2019/2020 import prototype |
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

- `index.html` — application shell and navigation mount points.
- `styles.css` — shared layout and component styles.
- `app.js` — mock data, page rendering, event handlers and demo logic.
- `pages/*.html` — HTML templates fetched by `app.js` and populated with dynamic values.

## Scope and limitations

- All records are synthetic demo data; changes are held locally in browser memory and reset on reload.
- No production backend API is called, and no production data is included.
- Excel upload controls demonstrate the UI only; files are not uploaded to a server or processed as production workbooks.
- Business rules and workflows not explicitly verified against the source application remain prototypes.

## Development checks

```bash
node --check app.js
```

Keep source and template files encoded as UTF-8. When changing a page's static structure, update its corresponding file under `pages/` and leave dynamic data and behavior in `app.js`.
